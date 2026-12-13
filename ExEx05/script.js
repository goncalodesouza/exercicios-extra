let t = document.getElementById("tarefa");
let p = document.getElementById("prioridade");
const add = document.getElementById("adicionar");
let c = document.getElementById("contador");
let a = document.getElementById("aviso");
let ctt = document.getElementById("contentor");
let todos = document.querySelector('[data-filtro="todas"]');
let pendentes = document.querySelector('[data-filtro="pendentes"]');
let concluidas = document.querySelector('[data-filtro="concluidas"]');

let tarefas = [];
let filtroAtual = "todas";
c.textContent = `Existem 0 tarefas pendentes`;

add.addEventListener("click", adicionar);
function adicionar() {
  let valorT = t.value.trim();

  if (valorT === "") {
    a.textContent = "Nome de tarefa inválido";
    a.style.color = "#EF4444";
    t.focus();
    return;
  } else {
    for (const itens of tarefas) {
      if (itens.texto.trim().toLowerCase() === valorT.toLowerCase()) {
        a.textContent = "Essa tarefa já existe!";
        a.style.color = "#EF4444";
        t.focus();
        return;
      }
    }
    let objeto = {
      id: Date.now(),
      texto: valorT,
      prioridade: p.value,
      concluida: false,
    };
    tarefas.push(objeto);
    t.value = "";
    a.textContent = "";
    a.style.color = "";
    t.focus();
  }

  renderizar();
}
function renderizar() {
  ctt.innerHTML = "";
  let cPen = 0;

  for (let i = 0; i < tarefas.length; i++) {
    if (tarefas[i].concluida === false) {
      cPen++;
    }
  }
  c.textContent = `Existem ${cPen} tarefas pendentes`;

  for (const item of tarefas) {
    if (filtroAtual === "pendentes" && item.concluida === true) {
      continue;
    } else if (filtroAtual === "concluidas" && item.concluida === false) {
      continue;
    } else if (filtroAtual === "todas") {
    }
    const taref = document.createElement("li");
    if (item.concluida === true) {
      taref.classList.add("concluido");
    }

    let TextoPrioridade = "";
    let CorPrioridade = "";

    switch (item.prioridade) {
      case "alta":
        TextoPrioridade = "Alta";
        CorPrioridade = "#EF4444";
        break;
      case "media":
        TextoPrioridade = "Média";
        CorPrioridade = "#D97706";
        break;
      case "baixa":
        TextoPrioridade = "Baixa";
        CorPrioridade = "#0284C7";
        break;
      default:
        TextoPrioridade = "Baixa";
        CorPrioridade = "#94A3B8";
        break;
    }

    let spanTexto = document.createElement("span");
    let spanPrioridade = document.createElement("span");
    let btnConcluir = document.createElement("button");
    let btnRemover = document.createElement("button");

    spanPrioridade.style.color = CorPrioridade;
    spanTexto.textContent = item.texto;
    spanPrioridade.textContent = TextoPrioridade;
    if (item.concluida === true) {
      btnConcluir.textContent = "Reabrir";
    } else if (item.concluida === false) {
      btnConcluir.textContent = "Concluir";
    }
    btnRemover.textContent = "Remover";

    btnConcluir.addEventListener("click", adic);
    function adic() {
      item.concluida = !item.concluida;
      renderizar();
    }

    btnRemover.addEventListener("click", remov);
    function remov() {
      tarefas = tarefas.filter((t) => t.id !== item.id);
      renderizar();
    }
    taref.appendChild(spanTexto);
    taref.appendChild(spanPrioridade);
    taref.appendChild(btnConcluir);
    taref.appendChild(btnRemover);
    ctt.appendChild(taref);
  }
}

todos.addEventListener("click", tds);
function tds() {
  filtroAtual = "todas";
  todos.classList.add("ativo");
  pendentes.classList.remove("ativo");
  concluidas.classList.remove("ativo");
  renderizar();
}

pendentes.addEventListener("click", pdts);
function pdts() {
  filtroAtual = "pendentes";
  todos.classList.remove("ativo");
  pendentes.classList.add("ativo");
  concluidas.classList.remove("ativo");
  renderizar();
}

concluidas.addEventListener("click", clds);
function clds() {
  filtroAtual = "concluidas";
  todos.classList.remove("ativo");
  pendentes.classList.remove("ativo");
  concluidas.classList.add("ativo");
  renderizar();
}

t.addEventListener("keydown", tratarTecla);
function tratarTecla(evento) {
  if (evento.key === "Enter") {
    adicionar();
  } else if (evento.key === "Escape") {
    t.value = "";
    a.textContent = "";
    a.style.color = "";
    t.focus();
  }
}
