// API Configuration
const API_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:3000' 
    : window.location.origin;

let currentValue = '0';
let previousValue = null;
let operator = null;
let shouldResetDisplay = false;
let calculationHistory = [];
let displayExpression = '0';
const MAX_HISTORY = 10;

const display = document.getElementById('display');
const historyList = document.getElementById('historyList');

function updateDisplay() {
    display.textContent = displayExpression;
}

function appendNumber(number) {
    if (shouldResetDisplay) {
        currentValue = '0';
        displayExpression = '0';
        shouldResetDisplay = false;
    }
    
    if (number === '.' && currentValue.includes('.')) {
        return;
    }
    
    if (currentValue === '0' && number !== '.') {
        currentValue = number;
        if (operator === null) {
            displayExpression = number;
        } else {
            displayExpression = displayExpression.slice(0, -1) + number;
        }
    } else {
        currentValue += number;
        if (operator === null || displayExpression.endsWith(operator + '0')) {
            if (displayExpression === '0') {
                displayExpression = number;
            } else if (operator && displayExpression.endsWith(operator + '0')) {
                displayExpression = displayExpression.slice(0, -1) + number;
            } else {
                displayExpression += number;
            }
        } else {
            displayExpression += number;
        }
    }
    
    updateDisplay();
}

function clearDisplay() {
    currentValue = '0';
    previousValue = null;
    operator = null;
    shouldResetDisplay = false;
    displayExpression = '0';
    updateDisplay();
    
    // Remove active class from all operators
    document.querySelectorAll('.operator').forEach(btn => {
        btn.classList.remove('active');
    });
}

function toggleSign() {
    if (currentValue === '0') return;
    
    if (currentValue.startsWith('-')) {
        currentValue = currentValue.substring(1);
    } else {
        currentValue = '-' + currentValue;
    }
    
    // Update display expression
    if (operator) {
        const parts = displayExpression.split(operator);
        displayExpression = parts[0] + operator + currentValue;
    } else {
        displayExpression = currentValue;
    }
    
    updateDisplay();
}

function percentage() {
    const value = parseFloat(currentValue);
    currentValue = (value / 100).toString();
    updateDisplay();
}

function setOperator(op) {
    if (previousValue !== null && operator !== null && !shouldResetDisplay) {
        calculate();
    }
    
    previousValue = parseFloat(currentValue);
    operator = op;
    shouldResetDisplay = false;
    
    // Update display to show operation
    if (!displayExpression.includes(op)) {
        displayExpression = currentValue + op + '0';
    }
    currentValue = '0';
    
    // Add active class to the selected operator
    document.querySelectorAll('.operator').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent === op) {
            btn.classList.add('active');
        }
    });
}

function calculate() {
    if (operator === null || previousValue === null) {
        return;
    }
    
    const current = parseFloat(currentValue);
    let result;
    
    switch (operator) {
        case '+':
            result = previousValue + current;
            break;
        case '-':
            result = previousValue - current;
            break;
        case '×':
            result = previousValue * current;
            break;
        case '÷':
            if (current === 0) {
                alert('Cannot divide by zero!');
                clearDisplay();
                return;
            }
            result = previousValue / current;
            break;
        default:
            return;
    }
    
    // Add to history with the full expression
    addToHistory(previousValue, operator, current, result);
    
    currentValue = result.toString();
    displayExpression = result.toString();
    operator = null;
    previousValue = null;
    shouldResetDisplay = true;
    updateDisplay();
    
    // Remove active class from all operators
    document.querySelectorAll('.operator').forEach(btn => {
        btn.classList.remove('active');
    });
}

function addToHistory(num1, op, num2, res) {
    const calculation = {
        expression: `${num1} ${op} ${num2}`,
        result: res
    };
    
    calculationHistory.unshift(calculation);
    
    // Keep only last 10 calculations
    if (calculationHistory.length > MAX_HISTORY) {
        calculationHistory.pop();
    }
    
    updateHistoryDisplay();
    
    // Save to database
    saveOperationToDatabase(num1, op, num2, res, calculation.expression);
}

async function saveOperationToDatabase(operand1, operator, operand2, result, expression) {
    try {
        const response = await fetch(`${API_URL}/api/operations`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                operand1,
                operator,
                operand2,
                result,
                expression
            })
        });
        
        if (!response.ok) {
            throw new Error('Failed to save operation');
        }
        
        const data = await response.json();
        console.log('Operation saved to database:', data);
    } catch (error) {
        console.error('Error saving to database:', error);
        // Continue working even if database save fails
    }
}

function updateHistoryDisplay() {
    if (calculationHistory.length === 0) {
        historyList.innerHTML = '<p class="empty-message">No calculations yet</p>';
        return;
    }
    
    historyList.innerHTML = calculationHistory.map((calc, index) => `
        <div class="history-item" onclick="useHistoryResult(${index})">
            <div class="calculation">${calc.expression}</div>
            <div class="result">= ${formatNumber(calc.result)}</div>
        </div>
    `).join('');
}

function formatNumber(num) {
    if (Math.abs(num) > 999999999) {
        return num.toExponential(5);
    }
    return num.toString();
}

function useHistoryResult(index) {
    currentValue = calculationHistory[index].result.toString();
    displayExpression = currentValue;
    updateDisplay();
}

async function clearHistory() {
    calculationHistory = [];
    updateHistoryDisplay();
    
    // Clear database
    try {
        const response = await fetch(`${API_URL}/api/operations`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            console.log('History cleared from database');
        }
    } catch (error) {
        console.error('Error clearing database history:', error);
    }
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') {
        appendNumber(e.key);
    } else if (e.key === '.') {
        appendNumber('.');
    } else if (e.key === '+' || e.key === '-') {
        setOperator(e.key);
    } else if (e.key === '*') {
        setOperator('×');
    } else if (e.key === '/') {
        e.preventDefault();
        setOperator('÷');
    } else if (e.key === 'Enter' || e.key === '=') {
        calculate();
    } else if (e.key === 'Escape') {
        clearDisplay();
    } else if (e.key === '%') {
        percentage();
    }
});

// Initialize display
updateDisplay();
updateHistoryDisplay();

// Theme management
function toggleMode() {
    const body = document.body;
    const modeToggle = document.getElementById('modeToggle');
    
    body.classList.toggle('light-mode');
    
    if (body.classList.contains('light-mode')) {
        modeToggle.innerHTML = '<span class="mode-icon">🌙</span><span class="mode-text">Dark Mode</span>';
        localStorage.setItem('calculatorTheme', 'light');
    } else {
        modeToggle.innerHTML = '<span class="mode-icon">☀️</span><span class="mode-text">Light Mode</span>';
        localStorage.setItem('calculatorTheme', 'dark');
    }
}

// Load history from database
async function loadHistoryFromDatabase() {
    try {
        const response = await fetch(`${API_URL}/api/operations`);
        if (response.ok) {
            const operations = await response.json();
            calculationHistory = operations.map(op => ({
                expression: op.expression,
                result: op.result,
                id: op.id
            }));
            updateHistoryDisplay();
            console.log('History loaded from database');
        }
    } catch (error) {
        console.error('Error loading history from database:', error);
        console.log('Using local history only');
    }
}

// Load saved theme on page load
window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('calculatorTheme');
    const modeToggle = document.getElementById('modeToggle');
    
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        modeToggle.innerHTML = '<span class="mode-icon">🌙</span><span class="mode-text">Dark Mode</span>';
    }
    
    // Load history from database
    loadHistoryFromDatabase();
});
