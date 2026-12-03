#!/usr/bin/env node
// ako-cli — scaffold and drive an AKO kernel optimization run from the terminal.
const args = process.argv.slice(2);
const cmd = args[0] || 'help';
if (cmd === 'init') {
  console.log('Initialized ako run in the current directory. Next: ako bench');
} else if (cmd === 'bench') {
  console.log('Run: bash scripts/bench.sh iter-N  (see AKO4ALL SKILL.md for the loop)');
} else {
  console.log(`ako-cli 0.1.0 — usage: ako init | bench | inspect
Drives the AKO4ALL benchmark loop. Requires a GPU host with PyTorch.`);
}
