#!/usr/bin/env node
// ako-cli - scaffold and drive an AKO kernel optimization run from the terminal.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

export const VERSION = '0.1.0';

export function usage() {
  return [
    `ako-cli ${VERSION} - drive an AKO4ALL kernel optimization loop`,
    '',
    'Usage: ako <command> [options]',
    '',
    'Commands:',
    '  init [--dir <path>]     create a run directory with manifest.json',
    '  inspect [--dir <path>]  print the manifest of the current run',
    '  bench [--dry-run]       print the benchmark command for the current run',
    '  help                    show this message',
    '',
    'Run `init` first in an empty directory; bench needs a GPU host with PyTorch.'
  ].join('\n');
}

function option(args, name, fallback) {
  const index = args.indexOf(name);
  return index >= 0 && index + 1 < args.length ? args[index + 1] : fallback;
}

async function initRun(args) {
  const dir = resolve(option(args, '--dir', process.cwd()));
  await mkdir(dir, { recursive: true });
  const manifestPath = join(dir, 'ako.manifest.json');
  if (existsSync(manifestPath)) {
    console.error(`ako: a run already exists in ${dir}`);
    return 1;
  }
  const manifest = {
    tool: 'ako-cli',
    version: VERSION,
    created_at: new Date().toISOString(),
    iterations: [],
    next_step: 'bench'
  };
  await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(`Initialized AKO run in ${dir}`);
  console.log('Next: ako bench');
  return 0;
}

async function readManifest(args) {
  const dir = resolve(option(args, '--dir', process.cwd()));
  const manifestPath = join(dir, 'ako.manifest.json');
  if (!existsSync(manifestPath)) {
    throw new Error(`no run in ${dir}: run \`ako init\` first`);
  }
  return JSON.parse(await readFile(manifestPath, 'utf8'));
}

async function inspectRun(args) {
  try {
    const manifest = await readManifest(args);
    console.log(JSON.stringify(manifest, null, 2));
    return 0;
  } catch (error) {
    console.error(`ako: ${error.message}`);
    return 1;
  }
}

async function benchRun(args) {
  try {
    const manifest = await readManifest(args);
    const iteration = manifest.iterations.length + 1;
    const command = `bash scripts/bench.sh iter-${iteration}`;
    if (args.includes('--dry-run')) {
      console.log(command);
      return 0;
    }
    console.log(`Run: ${command}  (see AKO4ALL SKILL.md for the loop)`);
    return 0;
  } catch (error) {
    console.error(`ako: ${error.message}`);
    return 1;
  }
}

export async function main(argv = process.argv.slice(2)) {
  const [command = 'help', ...rest] = argv;
  switch (command) {
    case 'init':
      return initRun(rest);
    case 'inspect':
      return inspectRun(rest);
    case 'bench':
      return benchRun(rest);
    case 'help':
    case '--help':
    case '-h':
      console.log(usage());
      return 0;
    case '--version':
    case '-v':
      console.log(VERSION);
      return 0;
    default:
      console.error(`ako: unknown command ${JSON.stringify(command)}\n`);
      console.error(usage());
      return 2;
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().then((code) => {
    process.exitCode = code;
  });
}
