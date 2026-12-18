import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const inDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const name = readdirSync(inDir)[0];
const id = name.replace(/\.in$/, '');
const text = readFileSync(join(inDir, name), 'utf8');

const KEYS = /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const EMAILS = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const CARDS = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;

let out = text;
if (out.includes('sk_') || out.includes('pk_') || out.includes('mfk_')) {
  out = out.replace(KEYS, '[KEY]');
}
if (out.includes('@')) out = out.replace(EMAILS, '[EMAIL]');
if (out.includes('0') || out.includes('1') || out.includes('2') || out.includes('3') ||
    out.includes('4') || out.includes('5') || out.includes('6') || out.includes('7') ||
    out.includes('8') || out.includes('9')) {
  out = out.replace(CARDS, '[CARD]');
}

writeFileSync(join(outDir, id + '.out'), out);
