// Calculator App — safe logic, no eval()
const displayEl = document.getElementById("display");
const expressionEl = document.getElementById("expression");
const historyEl = document.getElementById("history");

let current = "0";      // what you are typing now
let previous = "";      // first number of the operation
let operator = null;    // +  −  ×  ÷
let justEvaluated = false;
const history = [];

function format(value) {
  if (value === "Error") return value;
  const num = Number(value);
  if (!Number.isFinite(num)) return "Error";
  // Round away floating point noise like 0.30000000000000004
  const rounded = Math.round(num * 1e10) / 1e10;
  return String(rounded);
}

function updateDisplay() {
  displayEl.textContent = current;
  expressionEl.textContent =
    previous !== "" && operator ? `${previous} ${operator}` : "";
  historyEl.textContent = history.length
    ? history[history.length - 1]
    : "";
}

function appendNumber(digit) {
  if (current === "Error" || justEvaluated) {
    current = digit === "." ? "0." : digit;
    justEvaluated = false;
    return updateDisplay();
  }
  if (digit === "." && current.includes(".")) return; // one dot only
  if (current.replace("-", "").replace(".", "").length >= 12) return;
  current = current === "0" && digit !== "." ? digit : current + digit;
  updateDisplay();
}

function compute(a, b, op) {
  const x = Number(a);
  const y = Number(b);
  switch (op) {
    case "+": return x + y;
    case "−": return x - y;
    case "×": return x * y;
    case "÷": return y === 0 ? NaN : x / y;
    default: return y;
  }
}

function chooseOperator(op) {
  if (current === "Error") return;
  if (previous !== "" && operator && !justEvaluated) {
    // Chain operations: 2 + 3 + 4
    const result = compute(previous, current, operator);
    if (!Number.isFinite(result)) return showError();
    previous = format(result);
  } else {
    previous = current;
  }
  operator = op;
  current = "0";
  justEvaluated = false;
  updateDisplay();
}

function equals() {
  if (previous === "" || !operator || current === "Error") return;
  const result = compute(previous, current, operator);
  if (!Number.isFinite(result)) return showError();
  const answer = format(result);
  history.push(`${previous} ${operator} ${current} = ${answer}`);
  current = answer;
  previous = "";
  operator = null;
  justEvaluated = true;
  updateDisplay();
}

function showError() {
  current = "Error";
  previous = "";
  operator = null;
  justEvaluated = true;
  expressionEl.textContent = "Cannot divide by zero";
  displayEl.textContent = current;
}

function clearAll() {
  current = "0";
  previous = "";
  operator = null;
  justEvaluated = false;
  updateDisplay();
}

function deleteLast() {
  if (current === "Error" || justEvaluated) return clearAll();
  current = current.length > 1 ? current.slice(0, -1) : "0";
  if (current === "-") current = "0";
  updateDisplay();
}

function percent() {
  if (current === "Error") return;
  current = format(Number(current) / 100);
  updateDisplay();
}

function toggleSign() {
  if (current === "Error" || current === "0") return;
  current = current.startsWith("-") ? current.slice(1) : "-" + current;
  updateDisplay();
}

// Button clicks (event delegation by data attributes)
document.querySelectorAll("[data-number]").forEach((btn) =>
  btn.addEventListener("click", () => appendNumber(btn.dataset.number))
);
document.querySelectorAll("[data-operator]").forEach((btn) =>
  btn.addEventListener("click", () => chooseOperator(btn.dataset.operator))
);
document.querySelector('[data-action="equals"]').addEventListener("click", equals);
document.querySelector('[data-action="clear"]').addEventListener("click", clearAll);
document.querySelector('[data-action="delete"]').addEventListener("click", deleteLast);
document.querySelector('[data-action="percent"]').addEventListener("click", percent);
document.querySelector('[data-action="sign"]').addEventListener("click", toggleSign);

// Keyboard support
window.addEventListener("keydown", (e) => {
  if (/^[0-9.]$/.test(e.key)) appendNumber(e.key);
  else if (e.key === "+") chooseOperator("+");
  else if (e.key === "-") chooseOperator("−");
  else if (e.key === "*" || e.key.toLowerCase() === "x") chooseOperator("×");
  else if (e.key === "/") { e.preventDefault(); chooseOperator("÷"); }
  else if (e.key === "Enter" || e.key === "=") equals();
  else if (e.key === "Backspace") deleteLast();
  else if (e.key === "Escape") clearAll();
  else if (e.key === "%") percent();
});

updateDisplay();
