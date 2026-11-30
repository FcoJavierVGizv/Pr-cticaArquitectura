function ejecutar() {
  const conteo = {};

  for (let i = 0; i < 100; i++) {
    const num = Math.floor(Math.random() * 20) + 1;
    conteo[num] = (conteo[num] || 0) + 1;
  }

  console.table(conteo);
  document.getElementById("salida").textContent = JSON.stringify(conteo, null, 2);
}

ejecutar();
document.getElementById("btn").addEventListener("click", ejecutar);
