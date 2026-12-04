/* 
ao clicar em Gerar Contagem
  n = número introduzido
  lê n  
  x = 1
  resultado = ""
  se n <= 0 ou n = NaN:
    escrever = "Número inválido"
    retornar
  enquanto x <= n:
    resultado = resultado + x + " "
    x = x + 1
  escrever resultado
*/
const btn = document.getElementById("btn");
btn.addEventListener("click", gerarContagem);
const r = document.getElementById("res");
function gerarContagem() {
  let n = Number(document.getElementById("numero").value);
  let x = 1;
  let resultado = "";
  if (n <= 0 || Number.isNaN(n) || !Number.isInteger(n)) {
    r.textContent = "Número inválido";
    return;
  }
  while (x <= n) {
    resultado = resultado + x + " ";
    x = x + 1;
  }
  r.textContent = resultado.trim();
}
