function calcularTudo(precoU, quantidade) {
  if (!Number.isFinite(precoU) || !Number.isFinite(quantidade)) {
    return 0;
  }
  if (precoU <= 0 || quantidade <= 0) {
    return 0;
  }
  return precoU * quantidade;
}

function fatura(produto, precoTotal) {
  const produtoLimpo = produto.trim();
  return `${produtoLimpo}: ${precoTotal.toFixed(2)}€`;
}

const retaValida = calcularTudo(12.5, 2);
console.log(fatura("  Cabo HDMI  ", retaValida));

const retaInvalida = calcularTudo(-5, 3);
console.log(fatura("  Adaptador  ", retaInvalida));
