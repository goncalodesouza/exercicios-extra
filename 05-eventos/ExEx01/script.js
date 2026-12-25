const e = document.getElementById("estado");
const b = document.getElementById("btn");

b.addEventListener("click", clique);
function clique() {
  e.textContent = "Já houve clique...";
}
