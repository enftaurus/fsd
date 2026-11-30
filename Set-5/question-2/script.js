function add(a, b) { return a + b }
function subtract(a, b) { return a - b }
function multiply(a, b) { return a * b }
function divide(a, b) {
  if (b === 0) return 'Cannot divide by zero'
  return a / b
}

function calculate(op) {
  const a = parseFloat(document.getElementById('num1').value)
  const b = parseFloat(document.getElementById('num2').value)

  if (isNaN(a) || isNaN(b)) {
    document.getElementById('result').innerText = 'Please enter both numbers'
    return
  }

  let result
  switch (op) {
    case '+': result = add(a, b); break
    case '-': result = subtract(a, b); break
    case '*': result = multiply(a, b); break
    case '/': result = divide(a, b); break
  }

  document.getElementById('result').innerText = `Result: ${a} ${op} ${b} = ${result}`
}
