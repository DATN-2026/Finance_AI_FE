export const CURRENCY_OPTIONS = ['USD', 'EUR', 'GBP', 'JPY', 'CNY', 'SGD', 'MYR'];

// Localized currency symbol map
const CURRENCY_SYMBOLS = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
  CNY: '¥',
  SGD: 'S$',
  MYR: 'RM',
  VND: '₫'
};

// Simple currency conversion rates (relative to USD)
const EXCHANGE_RATES = {
  USD: 1.0,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 149.50,
  CNY: 7.24,
  SGD: 1.34,
  MYR: 4.47,
  VND: 25450.0,
};

export function getCurrencySymbol(code) {
  const currency = code || 'USD';
  return CURRENCY_SYMBOLS[currency] || currency;
}

export function getCurrencyFormatter(code) {
  const currency = code || 'USD';
  const symbol = getCurrencySymbol(currency);
  
  // Special handling for currencies with no decimal places
  const noDecimalCurrencies = ['JPY', 'CNY', 'VND'];
  const decimals = noDecimalCurrencies.includes(currency) ? 0 : 2;
  
  return (amount) => {
    const formattedAmount = amount.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    
    // For currencies that typically put symbol after (like EUR in some locales), 
    // we'll keep symbol before for consistency
    return `${symbol} ${formattedAmount}`;
  };
}

/**
 * Convert amount from one currency to another
 * @param amount - The amount to convert
 * @param fromCurrency - Source currency code
 * @param toCurrency - Target currency code
 * @returns Converted amount
 */
export function convertCurrency(
  amount,
  fromCurrency = 'USD',
  toCurrency = 'USD'
) {
  if (fromCurrency === toCurrency) {
    return amount;
  }

  const fromRate = EXCHANGE_RATES[fromCurrency] || 1;
  const toRate = EXCHANGE_RATES[toCurrency] || 1;

  // Convert to USD first, then to target currency
  const amountInUSD = amount / fromRate;
  const convertedAmount = amountInUSD * toRate;

  return convertedAmount;
}

/**
 * Simple formatter for currency display
 * @param {number|string} amount - Amount to format
 * @param {string} code - Currency code (default: VND)
 * @returns {string} Formatted currency string
 */
export function formatCurrency(amount, code = 'VND') {
  const formatter = getCurrencyFormatter(code);
  return formatter(Number(amount));
}
