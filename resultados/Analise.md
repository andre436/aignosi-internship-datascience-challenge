# Sílica no concentrado

[Voltar ao projeto](../README.md)

## O que os sensores acrescentam?

Nas últimas 820 horas observadas, a partir de 06/08/2017 20h, a floresta aleatória teve erro absoluto médio de 0.908 ponto percentual. A mediana fixa do treino teve erro de 0.897. O erro dos sensores ficou 1.2% acima da referência fixa.

![Comparação no teste](erro.png)

Se o laboratório já tiver liberado o resultado da hora anterior, repetir esse valor dá erro de 0.443 contra 0.908 dos sensores nas mesmas 820 horas. O atraso real determina qual comparação faz sentido.

### Efeito do atraso do laboratório

Cada cenário repete o teor medido há 1, 2, 4, 8 ou 24 horas. Compare apenas horas com todas as referências disponíveis.

| Método | Erro médio absoluto (p.p.) |
| --- | ---: |
| mediana | 0.897 |
| sensores | 0.908 |
| anterior | 0.443 |
| atraso_2h | 0.575 |
| atraso_4h | 0.773 |
| atraso_8h | 0.964 |
| atraso_24h | 1.076 |

## Como a qualidade variou?

![Série diária](serie.png)

De 10/03/2017 a 09/09/2017, a mediana horária foi 2.00% e a metade central ficou entre 1.44% e 3.01%. A mudança absoluta mediana entre horas consecutivas foi 0.23 ponto percentual.

A correlação com uma hora de atraso foi 0.78, com 24 horas foi 0.20 e com 168 horas foi 0.03. Uma correlação isolada não comprova um ciclo. Mantive as 25 horas fora dos limites de Tukey para investigar possíveis desvios reais.

## Qualidade da base

O CSV tem 737453 linhas, 24 colunas, 0 campos ausentes e 1171 linhas repetidas integralmente além da primeira ocorrência. Mantive as repetições porque leituras iguais podem representar estabilidade.

Há 4097 horários distintos e 318 horas sem observação na grade completa. Não interpolei as lacunas. Em 310 horas há mais de um valor de sílica. A mediana por hora reduz a influência de picos, mas pode ocultar desvios curtos.

## Associações no treino

O coeficiente de Spearman mede se valores maiores de um sensor acompanham valores maiores ou menores de sílica. Os cinco maiores em magnitude foram:

- Flotation Column 01 Air Flow (-0.241)
- Flotation Column 05 Level (-0.230)
- Flotation Column 04 Level (-0.216)
- Flotation Column 03 Air Flow (-0.201)
- Flotation Column 07 Level (-0.196)

