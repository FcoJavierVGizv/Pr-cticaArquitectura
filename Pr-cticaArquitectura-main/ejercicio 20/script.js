function convertirTexto(texto) {
  const mayus = texto.toUpperCase();
  const minus = texto.toLowerCase();
  console.log("Mayúsculas:", mayus);
  console.log("Minúsculas:", minus);
  return `${mayus}
${minus}`;
}

function ejecutar() {
  const texto = document.getElementById("texto").value;
  document.getElementById("salida").textContent = convertirTexto(texto);
}

ejecutar();
document.getElementById("btn").addEventListener("click", ejecutar);
