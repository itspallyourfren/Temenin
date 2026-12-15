import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

function walkDir(dir: string): string[] {
  const files: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkDir(full));
    } else if (/\.(ts|tsx|css)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

describe('Temenin Hard Design Rules Audit', () => {
  it('enforces No Pill (zero rounded-full), Zero <img>, Zero raster imports, and Zero neon hexes in src/', () => {
    const srcFiles = walkDir(path.resolve(process.cwd(), 'src'));
    expect(srcFiles.length).toBeGreaterThan(10);

    for (const file of srcFiles) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content, `rounded-full found in ${file}`).not.toMatch(/rounded-full/);
      expect(content, `<img tag found in ${file}`).not.toMatch(/<img\b/i);
      expect(content, `raster image import in ${file}`).not.toMatch(
        /from\s+['"][^'"]+\.(png|jpe?g|webp|gif)['"]/i,
      );
      expect(content, `neon hex found in ${file}`).not.toMatch(
        /#(00ff|ff00|39ff14|0ff0fc|ff00ff|00ffff)/i,
      );
      expect(content, `non-Jakarta font found in ${file}`).not.toMatch(
        /bricolage-grotesque|jetbrains-mono|Bricolage Grotesque|JetBrains Mono|ui-monospace/i,
      );
      if (file.includes(`${path.sep}i18n${path.sep}`)) {
        expect(content, `disallowed "dilema/dilemma" copy found in ${file}`).not.toMatch(
          /\bdilem+a\b/i,
        );
      }
      expect(content, `deprecated game title found in ${file}`).not.toMatch(
        /gun\s+to\s+your\s+head/i,
      );
    }

    const indexHtml = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
    expect(indexHtml, 'deprecated game title found in index.html').not.toMatch(
      /gun\s+to\s+your\s+head/i,
    );
  });
});
