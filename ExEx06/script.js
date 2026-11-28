let btn = document.getElementById("button");
btn.addEventListener("click", AlterarEstado);
btn.value = "Marcar Concluído";
let estadoAtual = "Pendente";
function AlterarEstado() {
  let pEstado = document.getElementById("estado");

  if (estadoAtual === "Pendente") {
    estadoAtual = "Concluído";
    btn.value = "Marcar Pendente";
    pEstado.style.color = "green";
  } else if (estadoAtual === "Concluído") {
    estadoAtual = "Pendente";
    btn.value = "Marcar Concluído";
    pEstado.style.color = "orange";
  }
  pEstado.innerText = `<Estado:></Estado:> ${estadoAtual}`;
}
