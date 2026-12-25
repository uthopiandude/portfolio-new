import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import { mkdirSync, copyFileSync } from 'node:fs';
import { initialProjects } from '../lib/project-content';
const root = fileURLToPath(new URL('.', import.meta.url));
export default defineConfig({
  root,
  resolve: { dedupe: ['react', 'react-dom', 'three', 'lucide-react'] },
  esbuild: { jsx: 'automatic' },
  server: {
    host: '127.0.0.1',
    cors: false,
    fs: { strict: true, allow: [root, fileURLToPath(new URL('../components', import.meta.url)), fileURLToPath(new URL('../lib', import.meta.url))] },
  },
  preview: { host: '127.0.0.1', cors: false },
  build: { sourcemap: false },
  plugins: [

    {
      name: 'portfolio-detail-pages',
      apply: 'build',
      writeBundle(options) {
        if (!options.dir) throw new Error("Missing build directory");
        mkdirSync(options.dir + '/photography', { recursive: true });
        copyFileSync(
          options.dir + '/index.html',
          options.dir + '/photography/index.html',
        );
        for (const slug of [
          'caffeine-tracker',
          ...initialProjects.map((p) => p.slug),
        ]) {
          const folder = options.dir + '/projects/' + slug;
          mkdirSync(folder, { recursive: true });
          copyFileSync(options.dir + '/index.html', folder + '/index.html');
        }
      },
    },
  ],
});
