const exchangeRates = {
  USD: 1,
  EUR: 0.87,
  IDR: 16656,
  JPY: 154
};

const amountInput = document.getElementById('amount');
const fromCurrency = document.getElementById('from-currency');
const toCurrency = document.getElementById('to-currency');
const convertBtn = document.getElementById('convert-btn');
const resultDiv = document.getElementById('result');

function convertCurrency(amount, from, to) {
  if (!exchangeRates[from] || !exchangeRates[to]) {
    return null;
  }
  const amountInUSD = amount / exchangeRates[from];
  const convertedAmount = amountInUSD * exchangeRates[to];
  return convertedAmount;
}

convertBtn.addEventListener('click', () => {
  const amount = parseFloat(amountInput.value);
  if (isNaN(amount) || amount <= 0) {
    resultDiv.textContent = 'Masukkan jumlah uang yang valid.';
    return;
  }
  if(fromCurrency.value === toCurrency.value) {
    resultDiv.textContent = `Hasil: ${amount.toFixed(2)} ${toCurrency.value}`;
    return;
  }
  const result = convertCurrency(amount, fromCurrency.value, toCurrency.value);
  if (result === null) {
    resultDiv.textContent = 'Konversi tidak dapat dilakukan.';
  } else {
    resultDiv.textContent = `Hasil: ${result.toFixed(2)} ${toCurrency.value}`;
  }
});