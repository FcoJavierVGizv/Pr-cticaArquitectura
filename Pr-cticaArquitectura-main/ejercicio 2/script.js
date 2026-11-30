function ejecutar() {
  const numeros = [];
  for (let i = 0; i < 100; i++) {
    numeros.push(Math.floor(Math.random() * 100) + 1);
  }

  console.table(numeros);

  const filtrados = numeros.filter(num => num >= 30 && num <= 70);
  console.table(filtrados);

  document.getElementById("salida").textContent = `Filtrados (30-70): [${filtrados.join(", ")}]`;
}

ejecutar();
document.getElementById("btn").addEventListener("click", ejecutar);
