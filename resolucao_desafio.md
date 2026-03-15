# Resolução das Questões

------------------------------------------------------------------------

# 1) Valor final da variável SOMA

Trecho do algoritmo:

    int INDICE = 12, SOMA = 0, K = 1;

    enquanto K < INDICE faça
    {
        K = K + 1;
        SOMA = SOMA + K;
    }

    imprimir(SOMA);

## Lógica

O algoritmo inicia com: - INDICE = 12 - SOMA = 0 - K = 1

O laço executa enquanto **K for menor que 12**.

Dentro do laço: 1. Primeiro K é incrementado. 2. Depois o novo valor de
K é somado em SOMA.

### Evolução das variáveis

  Iteração   K    SOMA
  ---------- ---- ------
  início     1    0
  1          2    2
  2          3    5
  3          4    9
  4          5    14
  5          6    20
  6          7    27
  7          8    35
  8          9    44
  9          10   54
  10         11   65
  11         12   77

Resultado final:

    SOMA = 77

------------------------------------------------------------------------

# 2) Descubra a lógica das sequências

## a)

1, 3, 5, 7, 9

Sequência de números ímpares (incremento de 2).

## b)

2, 4, 8, 16, 32, 64, 128

Cada número é o dobro do anterior.

## c)

0, 1, 4, 9, 16, 25, 36, 49

Quadrados perfeitos.

## d)

4, 16, 36, 64, 100

Quadrados dos números pares.

## e)

1, 1, 2, 3, 5, 8, 13

Sequência de Fibonacci.

## f)

2, 10, 12, 16, 17, 18, 19, 200

Números que, por extenso em português, começam com a letra **D**: dois,
dez, doze, dezesseis, dezessete, dezoito, dezenove, duzentos.

------------------------------------------------------------------------

# 3) Análise de faturamento diário

Objetivos: - Encontrar o menor faturamento - Encontrar o maior
faturamento - Contar quantos dias ficaram acima da média anual

Regras: - Dias com faturamento **0** são ignorados no cálculo da
média. - Complexidade **O(n)**.

``` javascript
function analisarFaturamento(faturamento) {
  let menor = Infinity;
  let maior = -Infinity;
  let soma = 0;
  let diasValidos = 0;

  for (let i = 0; i < faturamento.length; i++) {
    const valor = faturamento[i];

    if (valor > 0) {
      if (valor < menor) menor = valor;
      if (valor > maior) maior = valor;

      soma += valor;
      diasValidos++;
    }
  }

  const media = soma / diasValidos;

  let diasAcimaMedia = 0;

  for (let i = 0; i < faturamento.length; i++) {
    if (faturamento[i] > media) {
      diasAcimaMedia++;
    }
  }

  return {
    menorValor: menor,
    maiorValor: maior,
    diasAcimaDaMedia: diasAcimaMedia
  };
}
```

------------------------------------------------------------------------

# 4) Modelo lógico do banco de dados

## estados

-   id (PK)
-   codigo
-   nome

## clientes

-   id (PK)
-   razao_social
-   estado_id (FK → estados.id)

## tipos_telefone

-   id (PK)
-   descricao

## telefones

-   id (PK)
-   numero
-   cliente_id (FK → clientes.id)
-   tipo_telefone_id (FK → tipos_telefone.id)

Relacionamentos: - Um **estado** possui vários **clientes** - Um
**cliente** possui vários **telefones** - Um **tipo de telefone** pode
estar associado a vários telefones

Consulta SQL solicitada:

``` sql
SELECT 
    c.id AS codigo,
    c.razao_social,
    t.numero AS telefone
FROM clientes c
JOIN estados e ON c.estado_id = e.id
LEFT JOIN telefones t ON t.cliente_id = c.id
WHERE e.codigo = 'SP';
```

------------------------------------------------------------------------

# 5) Problema dos veículos

Dois veículos partem de cidades opostas:

-   Carro: 90 km/h
-   Caminhão: 80 km/h
-   Distância total: 125 km

Existem **3 pedágios**, e o carro perde **5 minutos em cada**,
totalizando **15 minutos de atraso**.

A pergunta é: **quando eles se cruzarem, qual estará mais próximo de
Ribeirão Preto?**

A resposta é que **nenhum estará mais próximo**.

No momento do encontro, ambos estão **no mesmo ponto da estrada**,
portanto estão **exatamente à mesma distância de Ribeirão Preto**.

As velocidades e os pedágios apenas alteram **o tempo e o local do
encontro**, mas não mudam o fato de que, no instante do cruzamento, os
dois ocupam o **mesmo ponto da rodovia**.
