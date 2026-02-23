
let operator = '';
let firstOperand = '';
let secondOperand = '';
let isSecond = false;
let display = document.getElementById('display');
function append(num) {
    
        if (!isSecond) {
            firstOperand += num;
          
        }else{
            secondOperand += num;
          
        }
        display.value = firstOperand + operator + secondOperand;
}
function setOperator(op) {
    if (firstOperand === '') return;
    operator = op;
    isSecond = true;
}
// function addDecimal() {
//   if (!currentInput.includes('.')) {
//     currentInput += '.';
//   }
// }
function calculate() {
  if (typeof operator !== 'string' || firstOperand === '' || secondOperand === '') return;
    const a = parseFloat(firstOperand);
    const b = parseFloat(secondOperand);
    let result = 0;
    switch (operator) {
        case '+':   
        result = a + b;
        break;
        case '-':
        result = a - b;
        break;
        case 'x':
        result = a * b;
        break;
        case '/':
        if (b === 0) {
            alert("Cannot divide by zero");
            return;
        } else {
            result = a / b;
        }
        break;
    }
    display.value = firstOperand + operator + secondOperand + ' = ' + result;
    firstOperand = result.toString();
    secondOperand = '';
    operator = '';
    isSecond = false;
    
}
function clearDisplay() {
  firstOperand = '';
  secondOperand = '';
  operator = '';
  isSecond = false;
  display.value = '';
}
function deleteLast() {
  if (!isSecond) {
    firstOperand = firstOperand.slice(0, -1);
    display.value = firstOperand;
  } else {
    secondOperand = secondOperand.slice(0, -1);
    display.value = secondOperand;
  }
}   
