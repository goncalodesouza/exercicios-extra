const tarefas = ["bola", "campo", "chuteiras", "baliza"];
tarefas.push("camisola");
console.log("Depois de push:", tarefas);

const temBola = tarefas.includes("bola");
console.log("Tem bola?", temBola);

const removerUltimo = tarefas.pop();
tarefas.splice(0, 1);
console.log("Removido com pop:", removerUltimo);
console.log("Após splice:", tarefas);

console.log("Resultado final:", tarefas, "| Total:", tarefas.length);
