function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

function subtract(a, b) {
  return a - b;
}

function divide(a, b) {
  return a / b;
}

function refund(price, amount) {
  return price - amount;
}

function discount(price, pct) {
  return price - (price * pct / 100);
}

module.exports = { add, multiply, subtract, divide, refund, discount };
