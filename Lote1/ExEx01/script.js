/*
d = introduzir pelo utilizador

ao clicar no botao Calcular():
  preco = 3

  se d == "" ou d < 1 ou d > 50 ou d = real:
    mostrar = "[ERROR] Introduza valores válidos."
    retorne
  
  se d <= 10km
    mostrar = "É uma entrega local e fica a ${preco.toFixed(2)}€" 
  se d > 10 e d <= 50:
    pMais = d - 10
    preco = preco + (0.40 * pMais)
    mostrar = "É uma entrega alargada e fica a ${preco.toFixed(2)}€"
*/

let r = document.getElementById("resultado");

const btnCalc = document.getElementById("calc-btn");
btnCalc.addEventListener("click", calcular);
function calcular() {
  const d = Number(document.getElementById("dist").value.trim());
  let preco = 3;

  if (Number.isNaN(d) || d < 1 || d > 50) {
    r.textContent = "[ERROR] Introduza um valor válido!";
    r.style.color = "#B42318";
    return;
  } else {
    if (d <= 10) {
      r.textContent = `É uma entrega local e o preço é ${preco.toFixed(2)}€`;
      r.style.color = "#1E6B4B";
    }
    if (d > 10 && d <= 50) {
      let pMais = d - 10;
      preco = preco + 0.4 * pMais;
      r.textContent = `É uma entrega alargada e o preço é ${preco.toFixed(2)}€`;
      r.style.color = "#1E6B4B";
    }
  }
}

const btnLimp = document.getElementById("limp-btn");
btnLimp.addEventListener("click", limpar);
function limpar() {
  const d2 = document.getElementById("dist");
  d2.value = "";
  r.textContent = "";
  d2.focus();
}

if (btnLimp) {
  btnLimp.addEventListener("click", limpar);
}
