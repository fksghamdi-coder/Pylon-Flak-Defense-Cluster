#!/usr/bin/env node
/**
 * Security Audit Gate - Pylon-Flak Defense Cluster
 * Scans source files and build outputs (out, dist, build, .next/static)
 * to prevent accidental leakage of API keys, credentials, or sensitive files.
 */

import fs from 'node:fs';
import path from 'node:path';

const PATTERNS = [
  {
    name: 'AWS Access Key ID',
    regex: /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/g,
  },
  {
    name: 'AWS Secret Access Key',
    regex: /(?:aws[_-]?secret[_-]?access[_-]?key|aws[_-]?secret)\s*[:=]\s*['"`][A-Za-z0-9/+=]{40}['"`]/gi,
  },
  {
    name: 'OpenAI API Key',
    regex: /\bsk-(?:proj-[A-Za-z0-9_-]{32,}|[A-Za-z0-9]{20}T3BlbkFJ[A-Za-z0-9]{20}|[A-Za-z0-9]{48})\b/g,
  },
  {
    name: 'GitHub Token',
    regex: /\b(?:gh[pous]_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{22,})\b/g,
  },
  {
    name: 'Slack Token',
    regex: /\bxox[baprs]-[0-9]{10,13}-[0-9]{10,13}-[A-Za-z0-9]{24,}\b/g,
  },
  {
    name: 'Google / Gemini API Key',
    regex: /\bAIza[0-9A-Za-z_-]{35}\b/g,
  },
  {
    name: 'Stripe Live Secret Key',
    regex: /\b(?:sk|rk)_live_[0-9a-zA-Z]{24,}\b/g,
  },
  {
    name: 'Private Key PEM',
    regex: /-----BEGIN (?:RSA |EC |DSA |OPENSSH |ENCRYPTED )?PRIVATE KEY-----/g,
  },
  {
    name: 'JWT / Session Secret',
    regex: /(?:jwt[_-]?secret|session[_-]?secret)\s*[:=]\s*['"`](?!YOUR_|MY_|CHANGEME|EXAMPLE|REPLACE)[^'"`\s]{16,}['"`]/gi,
  },
  {
    name: 'Database Connection String with Credentials',
    regex: /\b(?:mongodb(?:\+srv)?|postgres(?:ql)?|mysql|redis(?:s)?):\/\/[^:\s'"`]+:[^@\s'"`]+@[^\s'"`]+/gi,
  },
  {
    name: 'Generic Hardcoded API/Secret Key',
    regex: /(?:api[_-]?key|secret[_-]?key|private[_-]?key)\s*[:=]\s*['"`](?!MY_|YOUR_|EXAMPLE|REPLACE|DUMMY|TEST_)[A-Za-z0-9_-]{20,}['"`]/gi,
  },
];

const SENSITIVE_FILES = new Set([
  '.env',
  '.env.local',
  '.env.production',
  '.env.development',
  '.env.staging',
  'credentials.json',
  'service-account.json',
  'secrets.yaml',
  'secrets.yml',
  'id_rsa',
  'id_ed25519',
]);

const SENSITIVE_EXTENSIONS = new Set(['.pem', '.key', '.p12', '.pfx', '.jks']);

const TEXT_EXTENSIONS = new Set([
  '.js',
  '.mjs',
  '.cjs',
  '.ts',
  '.tsx',
  '.jsx',
  '.html',
  '.htm',
  '.css',
  '.json',
  '.txt',
  '.xml',
  '.yaml',
  '.yml',
  '.map',
  '.svg',
]);

const IGNORED_DIRS = new Set(['node_modules', '.git']);
const IGNORED_FILES = new Set(['.env.example', 'package-lock.json', 'bun.lock', 'tsconfig.tsbuildinfo']);
const MAX_SCAN_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

function getLineNumber(content, matchIndex) {
  let line = 1;
  for (let i = 0; i < matchIndex; i += 1) {
    if (content.charCodeAt(i) === 10) line += 1;
  }
  return line;
}

function scanDirectory(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (IGNORED_DIRS.has(entry.name)) continue;
      results.push(...scanDirectory(fullPath));
      continue;
    }

    if (!entry.isFile() || IGNORED_FILES.has(entry.name)) continue;

    const ext = path.extname(entry.name).toLowerCase();

    // 1. Check sensitive filenames and key/certificate extensions
    if (SENSITIVE_FILES.has(entry.name) || SENSITIVE_EXTENSIONS.has(ext)) {
      results.push({
        file: fullPath,
        type: 'SENSITIVE_FILE',
        detail: 'Sensitive credential/environment file detected in scanned path',
      });
    }

    // 2. Skip binary files (images, fonts, archives, media, PDFs)
    if (!TEXT_EXTENSIONS.has(ext) && !entry.name.startsWith('.env')) {
      continue;
    }

    // 3. Skip oversized files safely
    let stat;
    try {
      stat = fs.statSync(fullPath);
    } catch {
      continue;
    }
    if (stat.size > MAX_SCAN_FILE_BYTES) continue;

    // 4. Scan file content for secret patterns (without logging secret values)
    try {
      const content = fs.readFileSync(fullPath, 'utf-8');
      for (const pattern of PATTERNS) {
        pattern.regex.lastIndex = 0;
        const firstMatch = pattern.regex.exec(content);
        if (!firstMatch) continue;

        let count = 1;
        while (pattern.regex.exec(content) !== null) {
          count += 1;
        }

        const lineNum = getLineNumber(content, firstMatch.index);
        results.push({
          file: fullPath,
          type: pattern.name,
          detail: `Found ${count} potential secret(s) (first match at line ${lineNum})`,
        });
      }
    } catch {
      // Unreadable file, skip
    }
  }

  return results;
}

// Main execution
const cliArgs = process.argv.slice(2);
const defaultTargets = ['out', 'dist', 'build', '.next/static', 'app', 'components', 'lib', 'public'];
const requestedTargets = cliArgs.length > 0 ? cliArgs : defaultTargets;
const targets = requestedTargets.filter((target) => fs.existsSync(target));

if (targets.length === 0) {
  console.log('[SECURITY-GATE] No target directories found. Skipping scan.');
  process.exit(0);
}

console.log(`[SECURITY-GATE] Scanning: ${targets.join(', ')}`);
const findings = targets.flatMap((target) => scanDirectory(target));

if (findings.length > 0) {
  console.error('\n❌ SECURITY VIOLATION DETECTED:\n');
  for (const finding of findings) {
    console.error(`  File:   ${finding.file}`);
    console.error(`  Type:   ${finding.type}`);
    console.error(`  Detail: ${finding.detail}\n`);
  }
  console.error('BUILD BLOCKED. Remove secrets or sensitive files before proceeding.');
  process.exit(1);
} else {
  console.log('✅ [SECURITY-GATE] All clear. No secrets or sensitive files detected.');
  process.exit(0);
}
