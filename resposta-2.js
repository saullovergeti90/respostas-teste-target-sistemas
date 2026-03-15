/*
Questão 2 — Descubra a lógica e complete o próximo elemento

a) 1, 3, 5, 7, 9

É a sequência dos números ímpares, aumentando de 2 em 2.
Ou seja: 1 + 2 = 3, 3 + 2 = 5, 5 + 2 = 7, 7 + 2 = 9.

O código abaixo gera essa sequência automaticamente.
*/

let a = [];
for (let i = 1; i <= 9; i += 2) {
  a.push(i);
}
console.log("a)", a.join(", "));


/*
b) 2, 4, 8, 16, 32, 64, 128

Cada número é o dobro do anterior.
Exemplo:
2 × 2 = 4
4 × 2 = 8
8 × 2 = 16
...

O código abaixo começa com 2 e continua multiplicando por 2.
*/

let b = [2];
while (b.length < 7) {
  b.push(b[b.length - 1] * 2);
}
console.log("b)", b.join(", "));


/*
c) 0, 1, 4, 9, 16, 25, 36, 49

São os quadrados perfeitos dos números naturais.

0² = 0
1² = 1
2² = 4
3² = 9
4² = 16
5² = 25
6² = 36
7² = 49
*/

let c = [];
for (let i = 0; i <= 7; i++) {
  c.push(i * i);
}
console.log("c)", c.join(", "));


/*
d) 4, 16, 36, 64, 100

São os quadrados dos números pares.

2² = 4
4² = 16
6² = 36
8² = 64
10² = 100
*/

let d = [];
for (let i = 2; i <= 10; i += 2) {
  d.push(i * i);
}
console.log("d)", d.join(", "));


/*
e) 1, 1, 2, 3, 5, 8, 13

Essa é a sequência de Fibonacci.
Cada número é a soma dos dois anteriores.

1 + 1 = 2
1 + 2 = 3
2 + 3 = 5
3 + 5 = 8
5 + 8 = 13
*/

let e = [1, 1];
while (e.length < 7) {
  e.push(e[e.length - 1] + e[e.length - 2]);
}
console.log("e)", e.join(", "));


/*
f) 2, 10, 12, 16, 17, 18, 19, 200

São números que, quando escritos por extenso em português,
começam com a letra D.

2 → dois
10 → dez
12 → doze
16 → dezesseis
17 → dezessete
18 → dezoito
19 → dezenove
200 → duzentos
*/

let f = [2, 10, 12, 16, 17, 18, 19, 200];
console.log("f)", f.join(", "));