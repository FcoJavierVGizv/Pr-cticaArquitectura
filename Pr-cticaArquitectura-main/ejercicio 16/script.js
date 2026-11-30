function celsiusAFahrenheit(celsius) {
  return (celsius * 9 / 5) + 32;
}

function ejecutar() {
  const celsius = Number(document.getElementById("celsius").value);
  const fahrenheit = celsiusAFahrenheit(celsius);
  console.log(`${celsius}°C = ${fahrenheit}°F`);
  document.getElementById("salida").textContent = `${fahrenheit} °F`;
}

ejecutar();
document.getElementById("btn").addEventListener("click", ejecutar);
