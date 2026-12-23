const t = document.querySelector("h1");
const e = document.getElementById("estado");
const btn = document.getElementById("button");

if (e && btn) {
  let ativo = false;
  e.textContent = "Inativo";
  e.classList.add("estado-off");

  btn.addEventListener("click", clique);
  function clique() {
    ativo = !ativo;
    if (ativo === true) {
      e.textContent = "Ativo";
      e.classList.remove("estado-off");
      e.classList.add("estado-ok");
    } else {
      e.textContent = "Inativo";
      e.classList.remove("estado-ok");
      e.classList.add("estado-off");
    }
  }
}
