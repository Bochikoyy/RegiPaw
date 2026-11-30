import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { resolveJava21Home } from './jdk.js';

const scriptsDir = path.dirname(fileURLToPath(import.meta.url));
const backendDir = path.join(scriptsDir, '..', 'backend');
const isWin = process.platform === 'win32';
const javaHome = resolveJava21Home();

const env = { ...process.env };
if (javaHome) {
  env.JAVA_HOME = javaHome;
  env.PATH = `${path.join(javaHome, 'bin')}${path.delimiter}${env.PATH || ''}`;
  console.log(`[RegiPaw] Using JAVA_HOME=${javaHome}`);
}

const child = isWin
  ? spawn('cmd.exe', ['/d', '/s', '/c', 'mvnw.cmd spring-boot:run'], {
      cwd: backendDir,
      env,
      stdio: 'inherit',
    })
  : spawn('./mvnw', ['spring-boot:run'], {
      cwd: backendDir,
      env,
      stdio: 'inherit',
    });

child.on('exit', (code) => {
  process.exitCode = code ?? 0;
});
