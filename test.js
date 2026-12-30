'use strict';

const assert = require('assert');
const { convertBraSize, getSisterSizes } = require('./index');

assert.strictEqual(convertBraSize(32, 'DDD', 'US', 'UK').label, '32E');
assert.strictEqual(convertBraSize(34, 'DD', 'US', 'EU').label, '75E');
assert.strictEqual(convertBraSize(34, 'DD', 'US', 'FR').label, '90E');
assert.strictEqual(convertBraSize(32, 'DD', 'US', 'AU').label, '10DD');
assert.strictEqual(convertBraSize(34, 'G', 'US', 'UK').label, '34F');
assert.strictEqual(convertBraSize(34, 'DD', 'US', 'JP').label, '75F');
assert.strictEqual(convertBraSize(32, 'B', 'US', 'JP').label, '70C');

const sisters = getSisterSizes(34, 'D');
assert.strictEqual(sisters.sisterDown, '32DD');
assert.strictEqual(sisters.sisterUp, '36C');

console.log('All bra-size-formulas conversion & sister-size tests passed.');
