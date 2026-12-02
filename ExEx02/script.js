/*
quantidade = 5
mostrar quantidade
ao clicar em -1
  se quantidade > 0 entao
    quantidade = quantidade - 1
  senao
    não faz nada
  mostrar quantidade
*/
let quantidade = 5;
let total = document.querySelector("span");
total.textContent = quantidade;
function subtrair() {
  if (quantidade > 0) {
    quantidade = quantidade - 1;
  } else {
    return;
  }
  total.textContent = quantidade;
}
