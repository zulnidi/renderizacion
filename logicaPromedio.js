function validarYCalcularPromedio(inputs, resultadoDiv) {
  let suma = 0;
  let validas = 0;

  for (let i = 0; i < inputs.length; i++) {
    const input = inputs[i];
    input.style.border = "1px solid #ccc";
    const valor = parseFloat(input.value);

    if (isNaN(valor) || valor < 0 || valor > 5) {
      input.style.border = "2px solid #dc3545";
      resultadoDiv.textContent = ` Nota ${i + 1} inválida: "${input.value}". Debe estar entre 0 y 5.`;
      resultadoDiv.classList.add("error");
      return;
    }

    suma += valor;
    validas++;
  }

  const promedio = suma / validas;
resultadoDiv.textContent = ` El promedio es: ${promedio.toFixed(1)}`;
resultadoDiv.classList.remove("error");
}
export { validarYCalcularPromedio };
