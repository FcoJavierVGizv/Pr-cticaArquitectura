function azar(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function ejecutar() {
  const min = Number(document.getElementById("min").value);
  const max = Number(document.getElementById("max").value);
  const num = azar(min, max);
  console.log(`azar(${min}, ${max}):`, num);
  document.getElementById("salida").textContent = `Resultado: ${num}`;
}

ejecutar();
document.getElementById("btn").addEventListener("click", ejecutar);
