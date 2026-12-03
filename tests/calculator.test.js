const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { add, subtract, multiply, divide } = require('../src/calculator');

describe('Calculator Unit Tests', () => {
  it('menjumlahkan dua angka dengan benar', () => {
    assert.equal(add(2, 3), 5);
    assert.equal(add(-1, 1), 0);
  });

  it('mengurangkan dua angka dengan benar', () => {
    assert.equal(subtract(10, 4), 6);
  });

  it('mengalikan dua angka dengan benar', () => {
    assert.equal(multiply(3, 7), 21);
  });

  it('membagi dua angka dengan benar', () => {
    assert.equal(divide(20, 4), 5);
  });

  it('melempar error saat membagi dengan nol', () => {
    assert.throws(() => divide(10, 0), /Tidak dapat membagi dengan nol/);
  });

  it('melempar TypeError jika input bukan angka', () => {
    assert.throws(() => add('2', 3), TypeError);
    assert.throws(() => multiply(2, NaN), TypeError);
  });
});
