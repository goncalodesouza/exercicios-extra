/*
p = introduzir pelo utilizador
ao clicar em Calcular():
  se p < 1 || p > 500 || Number.isNaN(p) || !Number.isInteger(p):
    mostrar = [ERRO] Introuduz um valor válido
  senao:
    precoTotal = 0

    se p >= 1 && p <= 50:
      precoTotal = p * 0.10
      mostrar = `${precoTotal.toFixed(2)}€ Tiragem pequena`
    senao se p > 50 && p <= 500:
      precoTotal = 50 * 0.10
      mais50 = (p - 50) * 0.06
      precoTotal = precoTotal + mais50
      mostrar = `${precoTotal.toFixed(2)}€ Tiragem média/grande`

ao clicar em Limpar():
  p.value = ""
  mostar = ""
  p.focus()
*/

let r = document.getElementById("resultado");

const btnCalcular = document.getElementById("calc-btn");
btnCalcular.addEventListener("click", calcular);

function calcular() {
  const raw = document.getElementById("paginas").value.trim();
  const p = Number(raw);
  if (
    raw === "" ||
    p < 1 ||
    p > 500 ||
    Number.isNaN(p) ||
    !Number.isInteger(p)
  ) {
    r.textContent = "[ERROR] Introduz um valor válido!";
    r.style.color = "#B91C1C";
    return;
  } else {
    let precoTotal = 0;

    if (p >= 1 && p <= 50) {
      precoTotal = p * 0.1;
      r.textContent = `O preço é: ${precoTotal.toFixed(2)}€ e é uma Tiragem pequena`;
      r.style.color = "#15803D";
    } else if (p > 50 && p <= 500) {
      precoTotal = 50 * 0.1;
      let mais50 = (p - 50) * 0.06;
      precoTotal = precoTotal + mais50;
      r.textContent = `O preço é ${precoTotal.toFixed(2)}€ e é uma Tiragem média/grande`;
      r.style.color = "#15803D";
    }
  }
}

const btnLimpar = document.getElementById("limp-btn");
btnLimpar.addEventListener("click", limpar);
function limpar() {
  const p2 = document.getElementById("paginas");
  p2.value = "";
  r.textContent = "";
  p2.focus();
}
