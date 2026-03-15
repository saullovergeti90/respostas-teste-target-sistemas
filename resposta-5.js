/*
Questão 5 — Problema dos veículos

Quando os dois veículos se cruzam, os dois estão exatamente no mesmo ponto
da rodovia. Por causa disso, nesse exato instante, nenhum deles está mais
perto de Ribeirão Preto do que o outro, porque ambos ocupam a mesma posição
na estrada.

Portanto, a resposta é que os dois estarão à mesma distância de Ribeirão Preto.

A forma de chegar nisso é perceber que a pergunta faz uma espécie de
pegadinha lógica. A velocidade do carro, a velocidade do caminhão,
a distância total entre as cidades e até os pedágios influenciam apenas
o momento em que eles vão se encontrar e o ponto da estrada onde isso
acontece, mas não mudam o fato de que, no instante do cruzamento,
os dois estão no mesmo lugar.

Se estão no mesmo lugar, então a distância até Ribeirão Preto é igual
para ambos.

Os 3 pedágios também não mudam a resposta final. Como o carro perde
5 minutos em cada pedágio, ele terá um atraso total de 15 minutos ao
longo do trajeto. Isso faz com que o encontro aconteça em um ponto
diferente do que aconteceria sem os pedágios, provavelmente mais perto
de Ribeirão Preto, já que o caminhão continua avançando enquanto o carro
perde tempo.

Mesmo assim, no momento em que eles efetivamente se cruzam, continuam
estando no mesmo ponto da estrada. Por isso, nenhum estará mais próximo
de Ribeirão Preto; os dois estarão exatamente à mesma distância.
*/

const distanciaTotal = 125;
const velocidadeCarro = 90;
const velocidadeCaminhao = 80;

const quantidadePedagios = 3;
const atrasoPorPedagioMin = 5;
const atrasoTotalHoras = (quantidadePedagios * atrasoPorPedagioMin) / 60;

// Tempo até o encontro considerando o atraso total do carro
const tempoEncontro =
  (distanciaTotal + velocidadeCarro * atrasoTotalHoras) /
  (velocidadeCarro + velocidadeCaminhao);

// Posição do carro a partir de Ribeirão Preto
const posicaoCarro = velocidadeCarro * (tempoEncontro - atrasoTotalHoras);

// Posição do caminhão a partir de Ribeirão Preto
const posicaoCaminhao = distanciaTotal - velocidadeCaminhao * tempoEncontro;

console.log("Tempo até o encontro (horas):", tempoEncontro);
console.log("Posição do carro a partir de Ribeirão Preto (km):", posicaoCarro);
console.log("Posição do caminhão a partir de Ribeirão Preto (km):", posicaoCaminhao);

if (Math.abs(posicaoCarro - posicaoCaminhao) < 0.000001) {
  console.log("No momento do encontro, os dois estão à mesma distância de Ribeirão Preto.");
} else {
  console.log("Há diferença por arredondamento, mas na prática o ponto é o mesmo.");
}