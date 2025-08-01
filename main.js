"use strict";

import { crearInputNota } from "./uiNotas.js";
import { validarYCalcularPromedio } from "./logicaPromedio.js";

const btnOK = document.getElementById("ok");
const cantNotasInput = document.getElementById("cantNotas");
const listaNotas = document.getElementById("listaNotas");
const resultadoDiv = document.getElementById("resultadoPromedio");

btnOK.addEventListener("click", () => {
  resultadoDiv.textContent = "";
  resultadoDiv.className = "result-display";
  listaNotas.innerHTML = "";

  const cantidad = parseInt(cantNotasInput.value);

  if (isNaN(cantidad) || cantidad < 2 || cantidad > 10) {
    alert("Por favor, ingrese un número válido entre 2 y 10.");
    return;
  }

  for (let i = 0; i < cantidad; i++) {
    listaNotas.appendChild(crearInputNota(i));
  }

  const btnCalcular = document.createElement("button");
  btnCalcular.textContent = "Calcular Promedio";
  btnCalcular.className = "app-button";
  btnCalcular.style.marginTop = "20px";

  listaNotas.appendChild(btnCalcular);

  btnCalcular.addEventListener("click", () => {
    const inputs = document.querySelectorAll(".note-item .app-input");
    validarYCalcularPromedio(inputs, resultadoDiv);
  });
});
