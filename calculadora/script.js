const previousOperand = document.querySelector('.previous-operand');
const currentOperand = document.querySelector('.current-operand');
const buttons = document.querySelectorAll('button');

let current = '0', previous = '', operator = null, resetScreen = false, lastEq = '';

const mathOperations = {
    '+': (a, b) => a + b,
    '-': (a, b) => a - b,
    'x': (a, b) => a * b,
    '÷': (a, b) => b === 0 ? 'Erro' : a / b
};
const actions = {
    'AC': () => { current = '0'; previous = ''; operator = null; lastEq = ''; resetScreen = false; },
    '+/-': () => { current = (parseFloat(current) * -1).toString(); lastEq = ''; },
    '%': () => { current = (parseFloat(current) / 100).toString(); lastEq = ''; },
    '.': () => {
        if (resetScreen) { current = '0.'; resetScreen = false; lastEq = ''; return; }
        if (!current.includes('.')) current += '.';
    },
    '=': () => {
        if (!operator || resetScreen) return;
        const a = parseFloat(previous), b = parseFloat(current);
        if (isNaN(a) || isNaN(b)) return;

        let result = mathOperations[operator](a, b);
        if (result !== 'Erro') result = Math.round(result * 100000000) / 100000000;

        lastEq = `${previous} ${operator} ${current} =`;
        current = result.toString();
        operator = null;
        previous = '';
        resetScreen = true;
    }
}
function updateDisplay() {
    currentOperand.textContent = current;

    if (current.length > 14) {
        currentOperand.style.fontSize = '1.7rem';
    } else if (current.length > 9) {
        currentOperand.style.fontSize = '2.2rem';
    } else {
        currentOperand.style.fontSize = '3rem';
    }

    previousOperand.textContent = lastEq || (operator ? `${previous} ${operator}` : '');
}
buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const val = btn.textContent;
        
        if (val >= '0' && val <= '9') { // É número
            if (current === '0' || resetScreen) {
                current = val; resetScreen = false; lastEq = '';
            } else {
                current += val;
            }
        } else if (actions[val]) { // É uma ação especial (AC, +/-, %, ., =)
            actions[val]();
        } else if (mathOperations[val]) { // É um operador (+, -, x, ÷)
            if (operator && !resetScreen) actions['=']();
            previous = current;
            operator = val;
            resetScreen = true;
            lastEq = '';
        }
        updateDisplay();
    });
});