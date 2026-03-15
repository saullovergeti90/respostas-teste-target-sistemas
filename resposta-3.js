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