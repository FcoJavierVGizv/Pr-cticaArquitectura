function calcularPromedio(arr) {
  const suma = arr.reduce((acc, num) => acc + num, 0);
  return suma / arr.length;
}

function ejecutar() {
  const arr = document.getElementById("numeros").value.split(",").map(Number);
  const promedio = calcularPromedio(arr);
  console.log("Promedio:", promedio);
  document.getElementById("salida").textContent = `Promedio: ${promedio}`;
}

ejecutar();
document.getElementById("btn").addEventListener("click", ejecutar);
