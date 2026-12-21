import { spawnSync } from 'node:child_process';
import { posix } from 'node:path';

const MIGRATIONS_DIR = 'apps/migrations/src/migrations';
const DATA_SOURCE = 'apps/migrations/src/data-source.ts';

const [command, ...args] = process.argv.slice(2);
const commands = ['generate', 'show', 'run', 'revert'];
if (!commands.includes(command)) {
  throw new Error('Expected migration command: generate, show, run or revert.');
}

const useDocker = args.includes('--docker');
const forwarded = args.filter((arg) => arg !== '--docker');
const cli = [
  './node_modules/tsx/dist/cli.mjs',
  './node_modules/typeorm/cli.js',
  `migration:${command}`,
  '-d',
  DATA_SOURCE,
];

if (command === 'generate') {
  const name =
    forwarded[0] && !forwarded[0].startsWith('-') ? forwarded.shift()! : 'init';
  if (!/^[\p{L}\p{N}_-]+$/u.test(name)) {
    throw new Error('Use a migration name without spaces or path separators.');
  }
  cli.push(posix.join(MIGRATIONS_DIR, name));
}

const result = useDocker
  ? spawnSync(
      'docker',
      ['compose', 'run', '--rm', 'migrations', 'node', ...cli, ...forwarded],
      {
        stdio: 'inherit',
      },
    )
  : spawnSync(process.execPath, [...cli, ...forwarded], { stdio: 'inherit' });

if (result.error) {
  throw result.error;
}

process.exitCode = result.status ?? 1;
