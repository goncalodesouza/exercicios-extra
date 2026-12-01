/*
Quantidade = 5
Ao abrir a página, "Quantidade" é mostrada
Ao clicar em "+1", soma +1 a "Quantidade"
Atualizar o novo valor de "Quantidade" no ecrã
*/

let quantidade = 5;
let btn = document.querySelector("button#btn-add");
btn.addEventListener("click", adicionar);
let res = document.querySelector("span#amount");

res.textContent = quantidade;

function adicionar() {
  quantidade = quantidade + 1;
  res.textContent = quantidade;
}
