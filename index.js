const screen = document.querySelector(".screen");
const buttons = document.querySelector(".buttons");

const operators = ["+", "-", "x", "÷"];

function setScreen(value) {
  screen.textContent = String(value);
}

buttons.addEventListener("click", function (e) {
  const btn = e.target.closest("button");
  if (!btn) return;

  const value = btn.textContent;

  setScreen(screen.textContent || "0");

  if (value === "C") {
    setScreen("0");
    return;
  }

  if (value === "CLR") {
    setScreen(screen.textContent.slice(0, -1) || "0");
    return;
  }

  if (value === "=") {
    try {
      let expr = screen.textContent.replaceAll("x", "*").replaceAll("÷", "/");

      let result = eval(expr);
      let clean = parseFloat(result.toPrecision(10)).toString();
      setScreen(clean);
    } catch {
      setScreen("Error");
    }
    return;
  }

  if (value === "%") {
    if (!/[+\-x÷]/.test(screen.textContent)) return;

    const parts = screen.textContent.split(/([+\-x÷])/);
    if (parts.length < 3) return;

    const [first, op, last] = parts.slice(-3);
    if (!first || !op || !last) return;

    const base = parseFloat(first);
    const percent = parseFloat(last);

    if (isNaN(base) || isNaN(percent)) return;

    let percentValue = base * (percent / 100);
    let result;

    const jsOp = op.replace("x", "*").replace("÷", "/");

    try {
      result = eval(`${base} ${jsOp} ${percentValue}`);
      setScreen(result);
    } catch {
      setScreen("Error");
    }
    return;
  }

  if (operators.includes(value)) {
    const lastChar = screen.textContent.slice(-1);
    if (operators.includes(lastChar)) return;
    setScreen(screen.textContent + value);
    return;
  }

  if (screen.textContent === "0" && value !== ".") {
    setScreen(value);
    return;
  }

  if (screen.textContent.length >= 16) return;

  setScreen(screen.textContent + value);
});
