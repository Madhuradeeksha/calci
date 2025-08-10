class Calculator {
    constructor() {
        // Get display elements
        this.currentDisplay = document.getElementById('current-display');
        this.previousDisplay = document.getElementById('previous-display');
        
        // Initialize calculator state
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = null;
        this.shouldResetScreen = false;
        
        // Set up event listeners
        this.initEventListeners();
        this.updateDisplay();
    }
    
    initEventListeners() {
        // Button clicks
        document.addEventListener('click', (e) => {
            if (e.target.matches('.btn')) {
                this.handleButtonClick(e.target);
            }
        });
        
        // Keyboard support
        document.addEventListener('keydown', (e) => {
            this.handleKeyPress(e);
        });
    }
    
    handleButtonClick(button) {
        const action = button.getAttribute('data-action');
        const number = button.getAttribute('data-number');
        
        if (number !== null) {
            this.inputNumber(number);
        } else if (action) {
            switch (action) {
                case 'add':
                case 'subtract':  
                case 'multiply':
                case 'divide':
                    this.chooseOperation(action);
                    break;
                case 'equals':
                    this.calculate();
                    break;
                case 'clear':
                    this.clear();
                    break;
                case 'backspace':
                    this.delete();
                    break;
                case 'decimal':
                    this.inputDecimal();
                    break;
                case 'percentage':
                    this.percentage();
                    break;
            }
        }
        
        this.updateDisplay();
    }
    
    // Core calculator methods
    inputNumber(number) {
        if (this.shouldResetScreen) {
            this.currentOperand = number;
            this.shouldResetScreen = false;
        } else {
            this.currentOperand = this.currentOperand === '0' ? number : this.currentOperand + number;
        }
    }
    
    inputDecimal() {
        if (this.shouldResetScreen) {
            this.currentOperand = '0.';
            this.shouldResetScreen = false;
        } else if (!this.currentOperand.includes('.')) {
            this.currentOperand += '.';
        }
    }
    
    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        
        if (this.previousOperand !== '') {
            this.calculate();
        }
        
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.shouldResetScreen = true;
    }
    
    calculate() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (this.operation) {
            case 'add':
                computation = prev + current;
                break;
            case 'subtract':
                computation = prev - current;
                break;
            case 'multiply':
                computation = prev * current;
                break;
            case 'divide':
                computation = current !== 0 ? prev / current : 'Error';
                break;
            default:
                return;
        }
        
        this.currentOperand = computation.toString();
        this.operation = null;
        this.previousOperand = '';
        this.shouldResetScreen = true;
    }
    
    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = null;
        this.shouldResetScreen = false;
    }
    
    delete() {
        if (this.currentOperand.length > 1) {
            this.currentOperand = this.currentOperand.slice(0, -1);
        } else {
            this.currentOperand = '0';
        }
    }
    
    percentage() {
        const current = parseFloat(this.currentOperand);
        if (!isNaN(current)) {
            this.currentOperand = (current / 100).toString();
        }
    }
    
    updateDisplay() {
        this.currentDisplay.textContent = this.currentOperand;
        
        if (this.operation != null) {
            this.previousDisplay.textContent = `${this.previousOperand} ${this.getOperatorSymbol(this.operation)}`;
        } else {
            this.previousDisplay.textContent = '';
        }
    }
    
    getOperatorSymbol(operation) {
        switch (operation) {
            case 'add': return '+';
            case 'subtract': return '-';
            case 'multiply': return '×';
            case 'divide': return '÷';
            default: return '';
        }
    }
    
    handleKeyPress(e) {
        // Map keyboard keys to calculator functions
        if (e.key >= '0' && e.key <= '9') {
            this.inputNumber(e.key);
            this.updateDisplay();
        } else if (e.key === '.') {
            this.inputDecimal();
            this.updateDisplay();
        } else if (e.key === '+') {
            this.chooseOperation('add');
            this.updateDisplay();
        }
        // ... continue for other keys
    }
}

// Initialize calculator when page loads
document.addEventListener('DOMContentLoaded', () => {
    new Calculator();
});
