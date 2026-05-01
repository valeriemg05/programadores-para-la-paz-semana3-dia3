let semanasDeSeguimiento = 5;
let propuestasAtendidas = 0;
let semanaActual = 1;

console.log("Iniciando seguimiento de propuestas comunitarias");

while (semanaActual <= semanasDeSeguimiento) {
  console.log("Realizando seguimiento de la semana número:", semanaActual);
  propuestasAtendidas = propuestasAtendidas + 3;
  semanaActual = semanaActual + 1;
}

console.log("Total de propuestas atendidas durante el ciclo:", propuestasAtendidas);
console.log("Proceso de seguimiento finalizado.");
