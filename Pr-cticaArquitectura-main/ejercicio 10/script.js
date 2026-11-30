function numeroMayor(arr) {
  return Math.max(...arr);
}

function ejecutar() {
  const arr = document.getElementById("numeros").value.split(",").map(Number);
  const mayor = numeroMayor(arr);
  console.log("Mayor:", mayor);
  document.getElementById("salida").textContent = `Mayor: ${mayor}`;
}

ejecutar();
document.getElementById("btn").addEventListener("click", ejecutar);
