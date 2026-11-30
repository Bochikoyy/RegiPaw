import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';

function majorVersionOf(javaBin) {
  try {
    const out = execFileSync(javaBin, ['-version'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    return parseVersion(out);
  } catch (err) {
    const stderr = String(err?.stderr || err?.stdout || '');
    return parseVersion(stderr);
  }
}

function parseVersion(text) {
  const m = text.match(/version\s+"(\d+)(?:\.(\d+))?/i);
  if (!m) return 0;
  const first = Number(m[1]);
  return first === 1 ? Number(m[2] || 0) : first;
}

export function resolveJava21Home() {
  const exe = process.platform === 'win32' ? 'java.exe' : 'java';
  const javac = process.platform === 'win32' ? 'javac.exe' : 'javac';
  const candidates = [];

  if (process.env.JAVA_HOME) {
    candidates.push(process.env.JAVA_HOME);
  }

  if (process.platform === 'win32') {
    const jetbrainsDir = 'C:\\Program Files\\JetBrains';
    if (existsSync(jetbrainsDir)) {
      for (const entry of readdirSync(jetbrainsDir)) {
        candidates.push(path.join(jetbrainsDir, entry, 'jbr'));
      }
    }
    const userJdks = path.join(homedir(), '.jdks');
    if (existsSync(userJdks)) {
      for (const entry of readdirSync(userJdks)) {
        if (!entry.startsWith('.')) {
          candidates.push(path.join(userJdks, entry));
        }
      }
    }
    for (const dir of ['C:\\Program Files\\Eclipse Adoptium', 'C:\\Program Files\\Java']) {
      if (existsSync(dir)) {
        for (const entry of readdirSync(dir)) {
          candidates.push(path.join(dir, entry));
        }
      }
    }
  }

  let bestFallback = null;
  for (const home of candidates) {
    const javaBin = path.join(home, 'bin', exe);
    const javacBin = path.join(home, 'bin', javac);
    if (!existsSync(javaBin) || !existsSync(javacBin)) continue;
    const major = majorVersionOf(javaBin);
    if (major === 21) return home;
    if (major > 21 && !bestFallback) bestFallback = home;
  }
  return bestFallback || process.env.JAVA_HOME || '';
}
