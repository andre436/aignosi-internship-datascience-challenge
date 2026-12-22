# Sílica no concentrado de minério de ferro

O painel usa dados históricos agregados. A pergunta é se as medições ao fim da hora ajudam a estimar a sílica antes que chegue o laudo. O modelo com sensores obteve MAE de 0,908 ponto percentual e a mediana do treino, 0,897. A disponibilidade do resultado anterior precisa ser confirmada.

## Abrir o site

Extraia o ZIP inteiro. Abra index.html para consultar o painel offline. A busca local funciona sem chave. Os links de download dos ZIPs, do Kaggle e das fontes externas precisam de internet.

Com Docker Desktop em execução, abra o terminal na pasta que contém compose.yaml e rode:

    docker compose up --build

Abra http://localhost:8080 e use Ctrl+C para sair. Para remover o contêiner, rode docker compose down. Para outra porta, defina PORT no arquivo .env ao lado de compose.yaml.

Sem Docker, use Node.js 22 ou superior e rode node server.cjs. Acesse http://127.0.0.1:8080.

## Chat opcional

Para usar a Groq no Docker, crie um arquivo .env local com a variável GROQ_API_KEY e o valor da sua própria chave, separados por um sinal de igual. Reinicie com docker compose up --force-recreate. Com Node, use node --env-file=.env server.cjs. Não publique esse arquivo. O chat envia a pergunta e a última troca à Groq quando configurado. O uso pode consumir sua cota.

## Reproduzir a análise

Baixe a base de Eduardo Magalhães em https://www.kaggle.com/datasets/edumagalhaes/quality-prediction-in-a-mining-process e extraia MiningProcess_Flotation_Plant_Database.csv em dados/. O CSV bruto não acompanha os pacotes.

    docker compose --profile analise run --rm analise

Ou use Python 3.14 em um ambiente virtual:

    python -m pip install -r requirements.txt
    python analise.py

O script grava e substitui os relatórios em resultados/. O ZIP Projeto inclui os resultados calculados. O ZIP Docker gera esses arquivos ao executar o serviço opcional. O site e os slides usam uma cópia fixa dos resultados e não mudam automaticamente após a execução.

## Referências

[Desafio da Aignosi](https://github.com/Aignosi/aignosi-internship-datascience-challenge) e [remoção de impurezas por flotação reversa](https://www.jstage.jst.go.jp/article/ijsmer/25/1/25_122/_article).

## Apresentação

[Assistir aos 24 slides](https://aignosi-flotacao-436.vercel.app/#slides) ou abrir index.html e escolher Ver slides. Use as setas ou deslize no celular. O leitor exibe imagens do PowerPoint. Baixe o PPTX para editar os gráficos.

[Referências do tratamento, com páginas ampliáveis](https://aignosi-flotacao-436.vercel.app/#livros). As imagens de OpenIntro Statistics têm licença CC BY-SA 3.0 e as de Think Stats, CC BY-NC-SA 4.0. Os créditos e as licenças acompanham cada página.
