function esPalindromo(palabra) {
  const invertida = palabra.split("").reverse().join("");
  return palabra === invertida;
}

function ejecutar() {
  const palabra = document.getElementById("palabra").value;
  const resultado = esPalindromo(palabra);
  console.log(`¿Es palíndromo "${palabra}"?:`, resultado);
  document.getElementById("salida").textContent = resultado ? "Es palíndromo" : "No es palíndromo";
}

ejecutar();
document.getElementById("btn").addEventListener("click", ejecutar);
