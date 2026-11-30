function palabraMasLarga(frase) {
  const palabras = frase.split(" ");
  let mayor = "";

  for (let i = 0; i < palabras.length; i++) {
    if (palabras[i].length > mayor.length) {
      mayor = palabras[i];
    }
  }
  return mayor;
}

function ejecutar() {
  const frase = document.getElementById("frase").value;
  const resultado = palabraMasLarga(frase);
  console.log("Palabra más larga:", resultado);
  document.getElementById("salida").textContent = `Más larga: ${resultado}`;
}

ejecutar();
document.getElementById("btn").addEventListener("click", ejecutar);
