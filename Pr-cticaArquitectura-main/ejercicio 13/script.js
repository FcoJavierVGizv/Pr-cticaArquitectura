function ejecutar() {
  const frase = document.getElementById("frase").value;
  const palabras = frase.split(" ");
  console.log("Cantidad de palabras:", palabras.length);
  document.getElementById("salida").textContent = `Palabras: ${palabras.length}`;
}

ejecutar();
document.getElementById("btn").addEventListener("click", ejecutar);
