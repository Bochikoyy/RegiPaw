import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(fileURLToPath(import.meta.url));
const vite = path.join(root, '..', 'node_modules', 'vite', 'bin', 'vite.js');
const children = [
  spawn(process.execPath, ['--watch', 'server.js'], { cwd: path.join(root, '..'), stdio: 'inherit' }),
  spawn(process.execPath, [vite, '--host', '127.0.0.1'], { cwd: path.join(root, '..'), stdio: 'inherit' }),
];

let stopping = false;
function stop(code = 0) {
  if (stopping) return;
  stopping = true;
  for (const child of children) if (child.exitCode === null) child.kill();
  process.exitCode = code;
}
for (const child of children) child.on('exit', (code) => stop(code ?? 0));
process.on('SIGINT', () => stop(0));
process.on('SIGTERM', () => stop(0));
