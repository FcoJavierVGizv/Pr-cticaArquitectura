function sumar() {
  const num1 = Number(prompt("Ingresa el primer número:"));
  const num2 = Number(prompt("Ingresa el segundo número:"));
  const suma = num1 + num2;

  console.log("La suma es:", suma);
  document.getElementById("salida").textContent = `La suma es: ${suma}`;
}

sumar();
document.getElementById("btn").addEventListener("click", sumar);
