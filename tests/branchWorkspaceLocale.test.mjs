import test from 'node:test';
import assert from 'node:assert/strict';
import {branchNumber, branchMoney} from '../src/branchWorkspace.js';

test('branch workspace uses Latin numerals and the SYP currency code', () => {
  assert.equal(branchNumber(1234567n), '1,234,567');
  assert.equal(branchMoney(1234567n), '1,234,567 SYP');
});
