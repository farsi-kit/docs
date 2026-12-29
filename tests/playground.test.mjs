import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { bankLogos } from '../src/bankLogos.ts';
import { allFunctions, evaluateExample, examples, formatValue, groups } from '../src/examples.ts';

test('every utility is selectable exactly once', () => {
  assert.deepEqual(allFunctions.toSorted(), Object.keys(examples).sort());
  assert.equal(groups.digits[0], 'digitsEnToFa');
});
for (const [name, example] of Object.entries(examples)) {
  test(`${name} displays a good sample and keeps typed text as a string`, () => {
    const valid = evaluateExample(name, example.sample);
    assert.equal(valid.thrown, false);
    assert(!(valid.value instanceof Error));
    assert.match(valid.code, new RegExp(`${name}\\(`));
    assert(valid.code.includes(JSON.stringify(example.sample)));
    for (const input of ['null', 'undefined', '{}', '[]']) {
      const result = evaluateExample(name, input);
      assert(result.code.includes(JSON.stringify(input)));
      assert.equal(typeof formatValue(result.value).text, 'string');
    }
  });
}
test('a thrown exception, a returned error and an invalid result stay distinct', () => {
  const thrown = evaluateExample('phoneNumberNormalizer', '09');
  assert.equal(thrown.thrown, true);
  assert(thrown.value instanceof Error);
  assert.equal(thrown.value.message, 'phone number is not valid');
  const returned = evaluateExample('numberToWords', '1.5');
  assert.equal(returned.thrown, false);
  assert(returned.value instanceof TypeError);
  assert.deepEqual(evaluateExample('isPhoneNumberValid', '09'), {
    code: 'isPhoneNumberValid("09")',
    value: false,
    thrown: false,
  });
  assert.equal(evaluateExample('phoneNumberNormalizer', '09120000000').value, '+989120000000');
});
test('copied calls escape text and reflect options', () => {
  assert.equal(evaluateExample('digitsEnToFa', 'a"b').code, 'digitsEnToFa("a\\"b")');
  assert.equal(
    evaluateExample('phoneNumberNormalizer', '09120000000', true).code,
    'phoneNumberNormalizer("09120000000", "0")',
  );
  assert.equal(evaluateExample('numberToWords', '3', true).value, 'سوم');
  assert.equal(evaluateExample('bankTitle', '62198618', true).value, 'بلوبانک');
  assert.equal(evaluateExample('numberToWords', '1.5').thrown, false);
});
test('number words keep empty input, zero and NaN distinct', () => {
  for (const [input, type, text] of [
    ['', 'string', '""'],
    ['صفر', 'number', '0'],
    ['دو هزار', 'number', '2000'],
    ['دو  هزار', 'number', 'NaN'],
  ]) {
    const result = evaluateExample('wordsToNumber', input);
    assert.equal(result.thrown, false);
    assert.deepEqual(formatValue(result.value), { type, text });
  }
});
test('the company ID demo preserves the full input even when the validator ignores its suffix', () => {
  const input = '10380284790abc';
  const result = evaluateExample('verifyIranianLegalId', input);
  assert.equal(result.code, 'verifyIranianLegalId("10380284790abc")');
  assert.equal(result.value, true);
});
test('bank identification formats the actual object as JSON and links to a local logo', () => {
  for (const [prefix, id] of [
    ['621986', 'saman'],
    ['62198618', 'blu'],
  ]) {
    const { value } = evaluateExample('resolveCardBank', prefix);
    assert.equal(value.bankId, id);
    assert.deepEqual(JSON.parse(formatValue(value).text), value);
  }
  for (const logo of Object.values(bankLogos)) assert(existsSync(`public${logo}`));
  assert.equal(evaluateExample('resolveCardBank', '000000').value, null);
});
