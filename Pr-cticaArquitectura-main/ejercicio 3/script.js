const persona = {
  nombre: "Laura",
  edad: 28,
  activo: true,
  nulo: null,
  indefinido: undefined,
  aficiones: ["Leer", "Viajar", "Programar"],
  direccion: {
    ciudad: "Granada",
    cp: "18001"
  }
};

console.log(persona);
console.table(persona);

document.getElementById("salida").textContent = JSON.stringify(persona, null, 2);
