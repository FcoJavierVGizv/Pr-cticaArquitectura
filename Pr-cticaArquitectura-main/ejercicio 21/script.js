function filtrarMayores(arr, valor) {
  return arr.filter(num => num > valor);
}

function ejecutar() {
  const arr = document.getElementById("numeros").value.split(",").map(Number);
  const valor = Number(document.getElementById("valor").value);
  const resultado = filtrarMayores(arr, valor);
  console.log("Mayores:", resultado);
  document.getElementById("salida").textContent = `Mayores que ${valor}: [${resultado.join(", ")}]`;
}

ejecutar();
document.getElementById("btn").addEventListener("click", ejecutar);
