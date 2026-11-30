function comprobar() {
  const num = Number(prompt("Ingresa un número:"));
  const resultado = num % 2 === 0 ? `${num} es par` : `${num} es impar`;

  console.log(resultado);
  document.getElementById("salida").textContent = resultado;
}

comprobar();
document.getElementById("btn").addEventListener("click", comprobar);
