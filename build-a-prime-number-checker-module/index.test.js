const primeChecker = require('./index');
const test = require('node:test');
const assert = require('node:assert/strict');

test('check prime number - true case', () => {
    assert.strictEqual(
        primeChecker.isPrime(5), 
        true
    );
});

test('check prime number - false case', () => {
    assert.strictEqual(
        primeChecker.isPrime(15), 
        false
    );
});

