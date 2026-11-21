import { cp, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

async function build() {
  await rm(distDir, { recursive: true, force: true });
  await mkdir(distDir, { recursive: true });

  const staticFiles = ['index.html', 'resume.html', '_headers', '_redirects'];
  for (const file of staticFiles) {
    await cp(path.join(rootDir, file), path.join(distDir, file));
  }

  const staticDirs = ['assets', 'Gsap X Webflow_files'];
  for (const dir of staticDirs) {
    await cp(path.join(rootDir, dir), path.join(distDir, dir), { recursive: true });
  }

  const projectImagesDist = path.join(distDir, 'Project Images');
  await mkdir(projectImagesDist, { recursive: true });
  const referencedImages = ['cartoon-face.jpg', 'grid-waves-bg.jpg'];
  for (const img of referencedImages) {
    await cp(
      path.join(rootDir, 'Project Images', img),
      path.join(projectImagesDist, img)
    );
  }

  console.log('Built static portfolio bundle in dist/ for Cloudflare deployment.');
}

build().catch((err) => {
  console.error('Build failed:', err);
  process.exit(1);
});
