import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const backendDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(backendDir, '..');

const processes = [
  spawn(process.execPath, ['--watch', 'server.js'], {
    cwd: backendDir,
    stdio: 'inherit',
  }),
  spawn(process.execPath, [path.join(rootDir, 'frontend', 'node_modules', 'vite', 'bin', 'vite.js')], {
    cwd: path.join(rootDir, 'frontend'),
    stdio: 'inherit',
  }),
];

function shutdown(signal) {
  for (const child of processes) {
    if (!child.killed) {
      child.kill(signal);
    }
  }
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

for (const child of processes) {
  child.on('exit', (code) => {
    if (code && code !== 0) {
      shutdown('SIGTERM');
      process.exit(code);
    }
  });
}
