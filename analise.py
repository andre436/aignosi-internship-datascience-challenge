"""Análise horária da flotação. Execute com python analise.py."""
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "resultados"
ALVO = "% Silica Concentrate"
FERRO = "% Iron Concentrate"


def carregar():
    arquivo = ROOT / "dados" / "MiningProcess_Flotation_Plant_Database.csv"
    df = pd.read_csv(arquivo, decimal=",", parse_dates=["date"])
    assert df.date.notna().all() and df.date.dt.floor("h").eq(df.date).all()
    grupos = df.groupby("date", sort=True)
    hora = grupos.median()
    hora["leituras"] = grupos.size()
    hora["valores_silica"] = grupos[ALVO].nunique()
    print(f"{len(df)} linhas, {len(hora)} horas")
    auditoria = (len(df), df.shape[1], df.isna().sum().sum(), df.duplicated().sum())
    return hora, auditoria


def avaliar(hora):
    # O ferro do concentrado também depende do laboratório.
    x = hora.drop(columns=[ALVO, FERRO, "leituras", "valores_silica"])
    y = hora[ALVO]
    corte = int(len(y) * .8)
    treino, teste = y.iloc[:corte], y.iloc[corte:]
    modelo = RandomForestRegressor(n_estimators=120, min_samples_leaf=10,
                                   random_state=42, n_jobs=2)
    modelo.fit(x.iloc[:corte], treino)
    previsoes = pd.DataFrame({"observado": teste, "mediana": treino.median(),
                              "sensores": modelo.predict(x.iloc[corte:])})
    # Referência condicional. Só vale se o laudo anterior já estiver disponível.
    previsoes["anterior"] = y.shift(freq="h").reindex(teste.index)
    for atraso in (2, 4, 8, 24):
        previsoes[f"atraso_{atraso}h"] = y.shift(freq=f"{atraso}h").reindex(teste.index)
    erros = previsoes.iloc[:, 1:].sub(teste, axis=0).abs()
    assert treino.index.max() < teste.index.min()
    assert abs(erros.sensores.mean() - mean_absolute_error(teste, previsoes.sensores)) < 1e-9
    previsoes.to_csv(OUT / "teste.csv")
    erros.groupby(erros.index.to_period("W")).mean().to_csv(OUT / "erros_semanais.csv")
    rho = x.iloc[:corte].corrwith(treino, method="spearman")
    rho = rho.sort_values(key=abs, ascending=False)
    rho.to_csv(OUT / "associacoes.csv", header=["spearman"])
    return erros, rho


def figuras(y, erros):
    plt.rcParams.update({"font.size": 11, "axes.spines.top": False,
                         "axes.spines.right": False, "axes.edgecolor": "#93a5ad"})
    dias = y.resample("D")
    fig, ax = plt.subplots(figsize=(10, 4), layout="constrained")
    ax.fill_between(dias.median().index, dias.quantile(.25), dias.quantile(.75),
                    color="#bde6dc", label="Metade central das horas")
    ax.plot(dias.median(), color="#00685f", label="Mediana diária")
    ax.axvline(erros.index[0], color="#ab4523", ls="--", label="Início do teste")
    ax.set_ylabel("Sílica no concentrado (%)")
    ax.legend(ncols=3, frameon=False, loc="upper center", bbox_to_anchor=(.5, 1.18))
    fig.savefig(OUT / "serie.png", dpi=160)
    plt.close(fig)
    fig, ax = plt.subplots(figsize=(9, 3), layout="constrained")
    barras = ax.barh(["Sensores", "Mediana do treino"],
                     erros[["sensores", "mediana"]].mean(), color=["#00685f", "#65798b"])
    ax.bar_label(barras, fmt="%.3f", padding=5)
    ax.margins(x=.18)
    ax.set_xlabel("Erro absoluto médio (pontos percentuais)")
    fig.savefig(OUT / "erro.png", dpi=160)
    plt.close(fig)


def main():
    OUT.mkdir(exist_ok=True)
    hora, (n, colunas, ausentes, duplicadas) = carregar()
    hora.to_csv(OUT / "horas.csv")
    y = hora[ALVO]
    serie = y.asfreq("h")
    erros, rho = avaliar(hora)
    figuras(y, erros)
    q1, q3 = y.quantile([.25, .75])
    margem = 1.5 * (q3 - q1)
    extremos = (~y.between(q1 - margem, q3 + margem)).sum()
    comum = erros.dropna()
    comum.mean().to_csv(OUT / "atrasos.csv", header=["erro_absoluto_medio"])
    tabela = "\n".join(f"| {col} | {v:.3f} |" for col, v in comum.mean().items())
    mensal = y.groupby(y.index.to_period("M")).median()
    mensal.to_csv(OUT / "mensal.csv")
    ganho = 100 * (1 - erros.sensores.mean() / erros.mediana.mean())
    resumo = f"""# Sílica no concentrado

[Voltar ao projeto](../Inicio.md)

## O que os sensores acrescentam?

Nas últimas {len(erros)} horas observadas, a partir de {erros.index[0]:%d/%m/%Y %Hh}, a floresta aleatória teve erro absoluto médio de {erros.sensores.mean():.3f} ponto percentual. A mediana fixa do treino teve erro de {erros.mediana.mean():.3f}. O erro dos sensores ficou {abs(ganho):.1f}% {"acima" if ganho < 0 else "abaixo"} da referência fixa.

![Comparação no teste](erro.png)

Se o laboratório já tiver liberado o resultado da hora anterior, repetir esse valor dá erro de {comum.anterior.mean():.3f} contra {comum.sensores.mean():.3f} dos sensores nas mesmas {len(comum)} horas. O atraso real determina qual comparação faz sentido.

### Efeito do atraso do laboratório

Cada cenário repete o teor medido há 1, 2, 4, 8 ou 24 horas. Compare apenas horas com todas as referências disponíveis.

| Método | Erro médio absoluto (p.p.) |
| --- | ---: |
{tabela}

## Como a qualidade variou?

![Série diária](serie.png)

De {y.index.min():%d/%m/%Y} a {y.index.max():%d/%m/%Y}, a mediana horária foi {y.median():.2f}% e a metade central ficou entre {q1:.2f}% e {q3:.2f}%. A mudança absoluta mediana entre horas consecutivas foi {serie.diff().abs().median():.2f} ponto percentual.

A correlação com uma hora de atraso foi {serie.autocorr(1):.2f}, com 24 horas foi {serie.autocorr(24):.2f} e com 168 horas foi {serie.autocorr(168):.2f}. Uma correlação isolada não comprova um ciclo. Mantive as {extremos} horas fora dos limites de Tukey para investigar possíveis desvios reais.

## Qualidade da base

O CSV tem {n} linhas, {colunas} colunas, {ausentes} campos ausentes e {duplicadas} linhas repetidas integralmente além da primeira ocorrência. Mantive as repetições porque leituras iguais podem representar estabilidade.

Há {len(y)} horários distintos e {serie.isna().sum()} horas sem observação na grade completa. Não interpolei as lacunas. Em {(hora.valores_silica > 1).sum()} horas há mais de um valor de sílica. A mediana por hora reduz a influência de picos, mas pode ocultar desvios curtos.

## Associações no treino

O coeficiente de Spearman mede se valores maiores de um sensor acompanham valores maiores ou menores de sílica. Os cinco maiores em magnitude foram:

""" + "\n".join(f"- {nome} ({valor:+.3f})" for nome, valor in rho.head().items())
    (OUT / "Analise.md").write_text(resumo + "\n", encoding="utf-8")
    print(resumo)


if __name__ == "__main__":
    main()

