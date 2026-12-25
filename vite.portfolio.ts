import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdirSync, copyFileSync } from 'node:fs';
import { initialProjects } from './lib/project-content';
export default defineConfig({
  root: 'portfolio-web',
  plugins: [
    react(),
    {
      name: 'portfolio-detail-pages',
      apply: 'build',
      writeBundle(options) {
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
