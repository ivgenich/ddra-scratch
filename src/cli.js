'use strict';

const program = require('commander');

/** Parse command-line flags for the config tool. Returns { debug, file }. */
function parseArgs(argv) {
  program
    .option('-d, --debug', 'print the parsed config')
    .option('-f, --file <path>', 'config file to load', 'config.yml')
    .parse(argv);
  return { debug: Boolean(program.debug), file: program.file };
}

module.exports = { parseArgs };
