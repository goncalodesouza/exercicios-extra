const codigoRaw = "  res-220  ";
const codigo = codigoRaw.toUpperCase().trim();

const stockRaw = " 15 ";
const stock = Number(stockRaw.trim());

const precoRaw = " 12,50 ".trim().replace(",", ".");
const preco = Number(precoRaw);

console.log(codigo);
console.log(stock);
console.log(Number.isInteger(stock));
console.log(preco);
console.log(Number.isFinite(preco));
