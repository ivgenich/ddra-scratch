'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { parseArgs } = require('../src/cli');

test('flags are parsed', () => {
  const args = parseArgs(['node', 'config-tool', '-d', '-f', 'app.yml']);
  assert.deepStrictEqual(args, { debug: true, file: 'app.yml' });
});
