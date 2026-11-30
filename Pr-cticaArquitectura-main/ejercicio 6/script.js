document.getElementById("btn").addEventListener("click", () => {
  const num = Number(document.getElementById("numero").value);
  const resultado = num % 2 === 0 ? `${num} es par` : `${num} es impar`;

  console.log(resultado);
  document.getElementById("salida").textContent = resultado;
});
