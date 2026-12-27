import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dateFormatter } from '../src/dateFormatter.js';

test('dateFormatter reuses the formatter of a locale and options', () => {
  const options = () => ({ timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit' });
  const formatter = dateFormatter('fr', options());

  assert.equal(dateFormatter('fr', options()), formatter);
  assert.notEqual(dateFormatter('en', options()), formatter);
  assert.notEqual(dateFormatter('fr', { ...options(), timeZone: 'UTC' }), formatter);
  assert.equal(formatter.format(new Date('2026-01-01T12:00:00Z')), '13:00');
});

test('dateFormatter throws on an unknown time zone, every time', () => {
  const build = () => dateFormatter('fr', { timeZone: 'Not/AZone' });
  assert.throws(build, RangeError);
  assert.throws(build, RangeError);
});
