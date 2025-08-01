function crearInputNota(index) {
  const div = document.createElement("div");
  div.className = "note-item";

  const label = document.createElement("label");
  label.htmlFor = `nota-${index}`;
  label.textContent = `Nota ${index + 1}:`;

  const input = document.createElement("input");
  input.type = "number";
  input.id = `nota-${index}`;
  input.placeholder = "0.0 - 5.0";
  input.min = "0";
  input.max = "5";
  input.step = "0.1";
  input.classList.add("app-input");

  div.append(label, input);
  return div;
}
export { crearInputNota };
