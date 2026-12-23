const arrayStock = [12, 0, -3, 7, 5, -1];
let somaStock = 0;

for (const num of arrayStock) {
  if (num > 0) {
    somaStock += num;
  }
}

console.log(somaStock);

for (let i = 0; i < arrayStock.length; i++) {
  console.log("Posição número:", i, "->", arrayStock[i]);
}

let reservatorio = 10;
let voltas = 0;

while (reservatorio > 0 && voltas < 20) {
  const gasto = Math.min(4, reservatorio);
  reservatorio -= gasto;
  voltas++;
  console.log("Voltas:", voltas, "| Restante:", reservatorio);
}
