const input = document.querySelector("#password");
const bar = document.querySelector("#bar");
const score = document.querySelector("#score");
const checks = {
  length: value => value.length >= 12,
  lower: value => /[a-z]/.test(value),
  upper: value => /[A-Z]/.test(value),
  number: value => /[0-9]/.test(value),
  symbol: value => /[^A-Za-z0-9]/.test(value)
};
input.addEventListener("input", () => {
  const value = input.value;
  let points = 0;
  for (const [name, test] of Object.entries(checks)) {
    const passed = test(value);
    document.querySelector(`[data-check="${name}"]`).classList.toggle("ok", passed);
    if (passed) points++;
  }
  bar.style.width = `${points * 20}%`;
  const labels = ["Très faible", "Faible", "Moyen", "Correct", "Fort", "Très fort"];
  score.textContent = value ? `${labels[points]} (${points}/5 critères)` : "En attente d'une saisie";
});
document.querySelector("#toggle").addEventListener("click", event => {
  const visible = input.type === "password";
  input.type = visible ? "text" : "password";
  event.currentTarget.textContent = visible ? "Masquer" : "Afficher";
});
