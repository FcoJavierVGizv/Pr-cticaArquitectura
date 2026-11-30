function filtrarPares(arr) {
  return arr.filter(num => num % 2 === 0);
}

function ejecutar() {
  const arr = document.getElementById("numeros").value.split(",").map(Number);
  const pares = filtrarPares(arr);
  console.log("Pares:", pares);
  document.getElementById("salida").textContent = `Pares: [${pares.join(", ")}]`;
}

ejecutar();
document.getElementById("btn").addEventListener("click", ejecutar);
