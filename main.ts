// Grandma Sau's Market Stall - make.fun entry builder.
// Copies game/ and screenshots/ into the output directory and writes
// dossier.json describing them. Node stdlib only.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
cpSync(new URL('./game', import.meta.url), join(out, 'game'), { recursive: true });
cpSync(new URL('./screenshots', import.meta.url), join(out, 'screenshots'), { recursive: true });

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
console.log('wrote dossier.json to ' + out);
