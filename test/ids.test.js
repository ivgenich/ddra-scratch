'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { newConfigId } = require('../src/ids');

test('config ids are prefixed random v4 uuids', () => {
  const id = newConfigId();
  assert.match(id, /^cfg-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  assert.notStrictEqual(newConfigId(), id);
});
