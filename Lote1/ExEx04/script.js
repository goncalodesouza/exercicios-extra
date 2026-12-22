let r = document.getElementById("resultado");

const calc = document.getElementById("calc");
calc.addEventListener("click", Calcular);

function Calcular() {
  let rawHoras = document.getElementById("horas").value.trim();
  let h = Number(rawHoras);
  let s = document.getElementById("servico").value;

  if (
    rawHoras === "" ||
    h < 1 ||
    h > 12 ||
    Number.isNaN(h) ||
    s === "" ||
    !Number.isInteger(h * 2)
  ) {
    r.textContent = "[ERRO] Introduza dados válidos!";
    r.style.color = "#F87171";
    return;
  } else {
    let precoHoras = h * 18.5;
    let precoTotal = 0;
    let precoServico = 0;
    if (s === "diurno") {
      let nometurno = "Diurno";
      precoTotal = precoTotal + precoHoras;
      r.textContent = `O turno é ${nometurno}; o pagamento base é: ${precoHoras.toFixed(2)}€, o bónus é: ${precoServico.toFixed(2)}€ e o preço total é: ${precoTotal.toFixed(2)}€`;
      r.style.color = "#059669";
    } else if (s === "noturno") {
      let nometurno = "Noturno";
      precoServico = precoServico + 15.0;
      precoTotal = precoHoras + precoServico;
      r.textContent = `O turno é ${nometurno}; o pagamento base é: ${precoHoras.toFixed(2)}€, o bónus é: ${precoServico.toFixed(2)}€ e o preço total é: ${precoTotal.toFixed(2)}€`;
      r.style.color = "#059669";
    }
  }
}

const limp = document.getElementById("limp");
limp.addEventListener("click", Limpar);

function Limpar() {
  let h2 = document.getElementById("horas");
  h2.value = "";
  h2.focus();
  let s2 = document.getElementById("servico");
  s2.value = "";
  r.textContent = "";
  r.style.color = "";
}
