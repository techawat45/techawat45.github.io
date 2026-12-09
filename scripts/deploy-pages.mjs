import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, cpSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const root = process.cwd();
const distDir = join(root, 'dist');

if (!existsSync(distDir)) {
  throw new Error('dist/ not found. Run "npm run build" first.');
}

// GitHub Pages must disable Jekyll so _astro/ asset folder is served
writeFileSync(join(distDir, '.nojekyll'), '');

const remoteUrl = execSync('git remote get-url origin', { cwd: root, encoding: 'utf8' }).trim();
const stagingDir = join(tmpdir(), `durian-lab-gh-pages-${Date.now()}`);
mkdirSync(stagingDir, { recursive: true });

try {
  cpSync(distDir, stagingDir, { recursive: true });
  execSync('git init -b gh-pages', { cwd: stagingDir, stdio: 'inherit' });
  execSync('git config user.name "Durian Lab Deploy"', { cwd: stagingDir, stdio: 'inherit' });
  execSync('git config user.email "techawat45@gmail.com"', { cwd: stagingDir, stdio: 'inherit' });
  execSync('git add -A', { cwd: stagingDir, stdio: 'inherit' });
  execSync('git commit -m "Deploy Durian Lab to GitHub Pages"', { cwd: stagingDir, stdio: 'inherit' });
  execSync(`git push --force "${remoteUrl}" gh-pages`, { cwd: stagingDir, stdio: 'inherit' });
  console.log('\nDeployed dist/ to branch gh-pages cleanly.');
} finally {
  rmSync(stagingDir, { recursive: true, force: true });
}
