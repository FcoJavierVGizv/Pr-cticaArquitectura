function revertirCadena(cadena) {
  return cadena.split("").reverse().join("");
}

function ejecutar() {
  const texto = document.getElementById("texto").value;
  const invertida = revertirCadena(texto);
  console.log(invertida);
  document.getElementById("salida").textContent = invertida;
}

ejecutar();
document.getElementById("btn").addEventListener("click", ejecutar);
