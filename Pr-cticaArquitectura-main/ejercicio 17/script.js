function ejecutar() {
  const arr = document.getElementById("numeros").value.split(",").map(Number);
  arr.sort((a, b) => a - b);
  console.log("Ordenados:", arr);
  document.getElementById("salida").textContent = `Ordenados: [${arr.join(", ")}]`;
}

ejecutar();
document.getElementById("btn").addEventListener("click", ejecutar);
