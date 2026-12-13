'use strict';

const uuidv4 = require('uuid/v4');

/** A new random id for a config entry, e.g. "cfg-3b241101-e2bb-4255-8caf-4136c566a962". */
function newConfigId() {
  return `cfg-${uuidv4()}`;
}

module.exports = { newConfigId };
