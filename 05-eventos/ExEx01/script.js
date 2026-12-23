const estadoEl = document.getElementById("estado");
const btnToggle = document.getElementById("button");

if (estadoEl && btnToggle) {
  let ativo = false;
  estadoEl.textContent = "Inativo";
  estadoEl.classList.add("estado-off");

  btnToggle.addEventListener("click", clique);
  function clique() {
    ativo = !ativo;
    if (ativo) {
      estadoEl.textContent = "Ativo";
      estadoEl.classList.remove("estado-off");
      estadoEl.classList.add("estado-ok");
    } else {
      estadoEl.textContent = "Inativo";
      estadoEl.classList.remove("estado-ok");
      estadoEl.classList.add("estado-off");
    }
  }
}
