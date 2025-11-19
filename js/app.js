const form = document.getElementById('form');
const amountInput = document.getElementById('amount');
const coefficientInput = document.getElementById('coefficient');
const gameTypeSelect = document.getElementById('gameType');
const gainValue = document.getElementById('gainValue');
const saveBtn = document.getElementById('saveBtn');
const historyList = document.getElementById('historyList');
const historyName = 'betHistory';

let currentWinning = 0;
let isValid = false;

loadHistory();

function loadHistory() {
  const history = JSON.parse(localStorage.getItem(historyName) || '[]');
  
  if (history.length === 0) {
      historyList.innerHTML = '<li class="history__list-empty">Історія порожня</li>';
      return;
  }

  historyList.innerHTML = history.map(bet => `
      <li class="history__list-item history-item">
          <div class="history-item-row">
              <span class="history-item-label">Гра</span>
              <span class="history-item-value">${bet.gameType}</span>
          </div>
          <div class="history-item-row">
              <span class="history-item-label">Ставка</span>
              <span class="history-item-value">${bet.amount.toFixed(2)} $</span>
          </div>
          <div class="history-item-row">
              <span class="history-item-label">Коефіцієнт</span>
              <span class="history-item-value">${bet.coefficient.toFixed(2)}</span>
          </div>
          <div class="history-item-row">
              <span class="history-item-label">Виграш</span>
              <span class="history-item-value">${bet.winning.toFixed(2)} $</span>
          </div>
      </li>
  `).join('');
}

function calculateWinning() {
    const amount = parseFloat(amountInput.value);
    const coefficient = parseFloat(coefficientInput.value);
    const gameType = gameTypeSelect.value;

    const isAmountValid = validateAmount(amount);
    const isCoefficientValid = validateCoefficient(coefficient);
    const isGameTypeValid = validateGameType(gameType);

    isValid = isAmountValid && isCoefficientValid && isGameTypeValid;

    if (isValid) {
        currentWinning = amount * coefficient;
        gainValue.textContent = currentWinning.toFixed(2) + ' $';
        saveBtn.disabled = false;
    } else {
        currentWinning = 0;
        gainValue.textContent = currentWinning.toFixed(2) + ' $';
        saveBtn.disabled = true;
    }
}

function validateAmount(amount) {
    const isValid = !isNaN(amount) && amount > 0;
    toggleError('amount', !isValid);
    return isValid;
}

function validateCoefficient(coefficient) {
    const isValid = !isNaN(coefficient) && coefficient > 1;
    toggleError('coefficient', !isValid);
    return isValid;
}

function validateGameType(gameType) {
    const isValid = gameType !== '';
    toggleError('gameType', !isValid);
    return isValid;
}

function toggleError(fieldName, showError) {
    const input = document.getElementById(fieldName);
    const error = document.getElementById(fieldName + 'Error');
    
    if (showError) {
        input.classList.add('error');
        error.style.display = 'block';
    } else {
        input.classList.remove('error');
        error.style.display = 'none';
    }
}

amountInput.addEventListener('input', calculateWinning);
coefficientInput.addEventListener('input', calculateWinning);
gameTypeSelect.addEventListener('change', calculateWinning);

form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!isValid) return;

    const bet = {
        amount: parseFloat(amountInput.value),
        coefficient: parseFloat(coefficientInput.value),
        gameType: gameTypeSelect.value,
        winning: currentWinning,
    };

    saveToHistory(bet);

    form.reset();
    gainValue.textContent = '0.00 $';
    saveBtn.disabled = true;
});

function saveToHistory(bet) {
    let history = JSON.parse(localStorage.getItem(historyName) || '[]');
    history.unshift(bet);

    if (history.length > 5) {
        history = history.slice(0, 5);
    }

    localStorage.setItem(historyName, JSON.stringify(history));
    loadHistory();
}