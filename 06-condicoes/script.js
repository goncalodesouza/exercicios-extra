const codigoRaw = "  aviso  ";
const codigo = codigoRaw.trim().toUpperCase();
let etiqueta = "";

switch (codigo) {
  case "OK":
    etiqueta = "Operacional";
    break;
  case "AVISO":
    etiqueta = "Atenção";
    break;
  case "ERRO":
    etiqueta = "Falha";
    break;
  default:
    etiqueta = "Desconhecido";
    break;
}

let severidade = 0;

if (codigo === "OK") {
  severidade = 0;
} else if (codigo === "AVISO") {
  severidade = 1;
} else if (codigo === "ERRO") {
  severidade = 2;
} else {
  severidade = -1;
}

console.log("Código | Etiqueta | Severidade");
console.log(codigo, etiqueta, severidade);
