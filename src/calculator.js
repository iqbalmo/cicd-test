/**
 * Modul kalkulator sederhana sebagai contoh logika bisnis yang diuji oleh CI.
 */

function add(a, b) {
  validateNumbers(a, b);
  return a + b;
}

function subtract(a, b) {
  validateNumbers(a, b);
  return a - b;
}

function multiply(a, b) {
  validateNumbers(a, b);
  return a * b;
}

function divide(a, b) {
  validateNumbers(a, b);
  if (b === 0) {
    throw new Error('Tidak dapat membagi dengan nol');
  }
  return a / b;
}

function validateNumbers(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number' || Number.isNaN(a) || Number.isNaN(b)) {
    throw new TypeError('Kedua argumen harus berupa angka yang valid');
  }
}

module.exports = {
  add,
  subtract,
  multiply,
  divide,
};
