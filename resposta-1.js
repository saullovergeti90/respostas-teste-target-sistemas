/*
Ao final do processamento, qual será o valor da variável SOMA?

O algoritmo começa definindo três variáveis:
INDICE com valor 12, SOMA com valor 0 e K com valor 1.

Em seguida, ele executa um laço de repetição enquanto o valor de K
for menor que 12.

Dentro desse laço:
primeiro o valor de K é aumentado em 1 e depois esse novo valor
é somado à variável SOMA.

Isso significa que o programa vai adicionando sucessivamente
os números:

2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 + 10 + 11 + 12

Quando K finalmente atinge o valor 12, a condição do laço
deixa de ser verdadeira e a repetição termina.

Nesse momento, a variável SOMA contém o resultado da soma
de todos esses números, que é 77.
*/

let INDICE = 12;
let SOMA = 0;
let K = 1;

while (K < INDICE) {
    K = K + 1;
    SOMA = SOMA + K;
}

console.log("Valor final de SOMA:", SOMA);