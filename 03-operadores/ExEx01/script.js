const precoUnitario = 12.5;
const quantidade = 4;
const descontoPercentagem = 10;

const subTotal = precoUnitario * quantidade;
const valorDesconto = subTotal * (descontoPercentagem / 100);
const valorTotal = subTotal - valorDesconto;
const quantidadePar = quantidade % 2 === 0;
const encomendaValida = quantidade > 0 && precoUnitario > 0;
const alertaDesconto = valorDesconto > 0 || valorTotal > 40;

console.log("Preço unitário: " + precoUnitario);
console.log("Quantidade: " + quantidade);
console.log("Percentagem de desconto: " + descontoPercentagem);

console.log("SubTotal: " + subTotal);
console.log("Valor do desconto: " + valorDesconto);
console.log("Valor total: " + valorTotal);
console.log("Quantidade é par: " + quantidadePar);
console.log("Encomenda válida: " + encomendaValida);
console.log("Alerta desconto: " + alertaDesconto);
