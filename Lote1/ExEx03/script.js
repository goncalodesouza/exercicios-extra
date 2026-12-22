/*
ao clicar em Calcular():
  rawHoras = introduzir pelo utilizador
  h = Number(rawHoras)
  s = introduzir pelo utilizador

  se rawHoras === "" ou s === "" ou Number.isNaN(h) ou h < 0.5 ou h > 20 ou !Number.isInteger(h * 2):
    mostrar = [ERRO] Introduz dados válidos!
    cor do mostrar = "#F87171"
    retorne
  senao:
    totalHoras = h * 28
    se s === "basica":
      totalServico = 35
      totalPreco = totalHoras + totalServico
      mostrar = Preco total: totalPreco.toFixed(2); Preco do serviço: totalServico.toFixed(2); Preco da mão de obra: totalHoras.toFixed(2)
      cor do mostrar = "#34D399"
    senao:
      se s === "completa":
        totalServico = 85
        totalPreco = totalHoras + totalServico
        mostrar = Preco total: totalPreco.toFixed(2); Preco do serviço: totalServico.toFixed(2); Preco da mão de obra: totalHoras.toFixed(2)
        cor do mostrar = "#34D399"
ao clicar em Limpar():
  h.value = ""
  s.value = ""
  r = ""
  cor mostrar = ""
  h.focus()
*/

let s = document.getElementById("servico");
let r = document.getElementById("resultado");

const CalcBtn = document.getElementById("calc-btn");
CalcBtn.addEventListener("click", calcular);
function calcular() {
  let rawHoras = document.getElementById("horas").value.trim();
  let h = Number(rawHoras);
  if (
    rawHoras === "" ||
    s.value === "" ||
    Number.isNaN(h) ||
    h < 0.5 ||
    h > 20 ||
    !Number.isInteger(h * 2)
  ) {
    r.textContent = "[ERROR] Introduz dados válidos!";
    r.style.color = "#F87171";
    return;
  } else {
    let totalHoras = h * 28.0;
    if (s.value === "basica") {
      let totalServico = 35.0;
      let totalPreco = totalHoras + totalServico;
      r.textContent = `Preço total: ${totalPreco.toFixed(2)}€; Preço do serviço: ${totalServico.toFixed(2)}€; Preço da mão de obra: ${totalHoras.toFixed(2)}€`;
      r.style.color = "#34D399";
    } else if (s.value === "completa") {
      let totalServico = 85.0;
      let totalPreco = totalHoras + totalServico;
      r.textContent = `Preço total: ${totalPreco.toFixed(2)}€; Preço do serviço: ${totalServico.toFixed(2)}€; Preço da mão de obra: ${totalHoras.toFixed(2)}€`;
      r.style.color = "#34D399";
    }
  }
}

const LimpBtn = document.getElementById("limp-btn");
LimpBtn.addEventListener("click", limpar);
function limpar() {
  const h2 = document.getElementById("horas");
  h2.value = "";
  s.value = "";
  r.textContent = "";
  r.style.color = "";
  h2.focus();
}
