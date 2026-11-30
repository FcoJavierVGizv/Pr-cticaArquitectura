function esPrimo(num) {
  if (num < 2) return false;
  for (let i = 2; i < num; i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function ejecutar() {
  const limite = Number(document.getElementById("limite").value);
  const primos = [];
  for (let i = 1; i <= limite; i++) {
    if (esPrimo(i)) {
      primos.push(i);
    }
  }
  console.log("Primos:", primos);
  document.getElementById("salida").textContent = `Primos: ${primos.join(", ")}`;
}

ejecutar();
document.getElementById("btn").addEventListener("click", ejecutar);
