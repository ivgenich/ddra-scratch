'use strict';

const { Command } = require('commander');

/** Parse command-line flags for the config tool. Returns { debug, file }. */
function parseArgs(argv) {
  const program = new Command();
  program
    .option('-d, --debug', 'print the parsed config')
    .option('-f, --file <path>', 'config file to load', 'config.yml')
    .parse(argv);
  const opts = program.opts();
  return { debug: Boolean(opts.debug), file: opts.file };
}

module.exports = { parseArgs };
