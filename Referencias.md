# Do livro ao código

[Referências ampliáveis no painel](https://aignosi-flotacao-436.vercel.app/#livros) · [Slides 19 a 24](https://aignosi-flotacao-436.vercel.app/#slides)

As fontes foram consultadas para explicar o tratamento depois da análise. As decisões sobre os dados industriais são específicas deste estudo.

## Agrupamento por hora

O autor reúne registros por dia e calcula uma média por grupo. O exemplo ensina a separar a tabela em grupos antes de resumir os valores.

**Aplicação na flotação**

Agrupamos as 737.453 leituras por data e hora. Usamos a mediana de cada variável para dar o mesmo peso a cada uma das 4.097 horas observadas. A coluna date já contém horas inteiras. A linha 20 verifica essa condição antes de agrupar.

[analise.py, linhas 19–24](https://github.com/andre436/aignosi-internship-datascience-challenge/blob/987823c4205441825a933fa3b3e6170c25357051/analise.py#L19-L24)

DOWNEY, Allen B. *Think Stats: Exploratory Data Analysis in Python*. Versão 2.2.1. Green Tea Press, 2014. Seção 12.1, p. 175. [Página 195 do PDF](https://greenteapress.com/thinkstats2/thinkstats2.pdf#page=195) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)

![Página 175](Livros/p195.jpg)

## Mediana e quartis

A mediana divide os valores ordenados ao meio. O primeiro e o terceiro quartis delimitam a metade central da distribuição.

**Aplicação na flotação**

A mediana horária da sílica foi 2,00% na série completa. A metade central das horas ficou entre 1,44% e 3,01%. A mediana fixa usada no teste foi 2,01%, calculada só no treino. Veja também a linha 39.

[analise.py, linhas 87–87](https://github.com/andre436/aignosi-internship-datascience-challenge/blob/987823c4205441825a933fa3b3e6170c25357051/analise.py#L87)

DIEZ, David; ÇETINKAYA-RUNDEL, Mine; BARR, Christopher D. *OpenIntro Statistics*. 4. ed. OpenIntro, 2019. Seção 2.1.5, p. 49. [Página 49 do PDF](https://fall2024.data606.net/materials/Textbooks/os4.pdf#page=49) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)

![Página 49](Livros/p49.jpg)

## Por que usar a mediana?

O exemplo altera uma observação extrema para comparar o efeito sobre a média, a mediana e outras medidas de dispersão.

**Aplicação na flotação**

Em 310 horas havia mais de um teor de sílica. A mediana reduz o peso de picos isolados. Mantivemos os registros originais para investigar desvios breves. Resumir uma hora pode esconder um pico curto. Os sensores e a sílica foram agregados separadamente.

[analise.py, linhas 21–24](https://github.com/andre436/aignosi-internship-datascience-challenge/blob/987823c4205441825a933fa3b3e6170c25357051/analise.py#L21-L24)

DIEZ, David; ÇETINKAYA-RUNDEL, Mine; BARR, Christopher D. *OpenIntro Statistics*. 4. ed. OpenIntro, 2019. Seção 2.1.6, p. 51. [Página 51 do PDF](https://fall2024.data606.net/materials/Textbooks/os4.pdf#page=51) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)

![Página 51](Livros/p51.jpg)

## Como identificar horas atípicas?

A amplitude interquartil é a diferença entre os quartis. As cercas de Tukey ficam a 1,5 vez essa distância abaixo de Q1 e acima de Q3.

**Aplicação na flotação**

A amplitude foi 3,01 − 1,44 = 1,57 p.p. O limite superior foi 3,01 + 1,5 × 1,57 = 5,365%. Mantivemos as 25 horas que ultrapassaram esse valor. O limite inferior foi −0,915%. Essas cercas descrevem a amostra. A operação ainda precisa definir o limite industrial.

[analise.py, linhas 87–89](https://github.com/andre436/aignosi-internship-datascience-challenge/blob/987823c4205441825a933fa3b3e6170c25357051/analise.py#L87-L89)

DIEZ, David; ÇETINKAYA-RUNDEL, Mine; BARR, Christopher D. *OpenIntro Statistics*. 4. ed. OpenIntro, 2019. Seção 2.1.5, p. 50. [Página 50 do PDF](https://fall2024.data606.net/materials/Textbooks/os4.pdf#page=50) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)

![Página 50](Livros/p50.jpg)

## Correlação de Spearman

Spearman compara a posição de cada observação nas duas séries ordenadas. Isso permite estudar relações crescentes ou decrescentes sem exigir uma reta.

**Aplicação na flotação**

No treino, a vazão de ar da coluna 1 teve o maior coeficiente em magnitude, −0,241. A relação é fraca e não permite concluir que mudar a vazão reduza a sílica. A ordenação usa o valor absoluto para comparar intensidades e preserva o sinal no CSV. O modelo manteve todas as 21 entradas.

[analise.py, linhas 50–52](https://github.com/andre436/aignosi-internship-datascience-challenge/blob/987823c4205441825a933fa3b3e6170c25357051/analise.py#L50-L52)

DOWNEY, Allen B. *Think Stats: Exploratory Data Analysis in Python*. Versão 2.2.1. Green Tea Press, 2014. Seção 7.7, p. 101. [Página 121 do PDF](https://greenteapress.com/thinkstats2/thinkstats2.pdf#page=121) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)

![Página 101](Livros/p121.jpg)

## Autocorrelação e atraso dos laudos

O livro compara uma série com versões defasadas dela mesma. A autocorrelação mostra como a semelhança muda à medida que o intervalo aumenta.

**Aplicação na flotação**

Na grade horária, a correlação foi 0,775 após uma hora e 0,033 após uma semana. Esse contraste motivou a comparação com o último laudo disponível. A linha 84 mantém as lacunas na grade horária. As linhas 42 a 44 simulam atrasos pelo relógio. A correlação não mede o erro de previsão.

[analise.py, linhas 122–122](https://github.com/andre436/aignosi-internship-datascience-challenge/blob/987823c4205441825a933fa3b3e6170c25357051/analise.py#L122)

DOWNEY, Allen B. *Think Stats: Exploratory Data Analysis in Python*. Versão 2.2.1. Green Tea Press, 2014. Seção 12.7, p. 185. [Página 205 do PDF](https://greenteapress.com/thinkstats2/thinkstats2.pdf#page=205) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)

![Página 185](Livros/p205.jpg)
