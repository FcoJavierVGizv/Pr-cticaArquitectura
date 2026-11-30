function contarVocales(palabra) {
  const vocales = "aeiouAEIOU";
  let contador = 0;

  for (let i = 0; i < palabra.length; i++) {
    if (vocales.includes(palabra[i])) {
      contador++;
    }
  }
  return contador;
}

function ejecutar() {
  const palabra = document.getElementById("palabra").value;
  const total = contarVocales(palabra);
  console.log(`Vocales en "${palabra}":`, total);
  document.getElementById("salida").textContent = `Vocales: ${total}`;
}

ejecutar();
document.getElementById("btn").addEventListener("click", ejecutar);
