import { defineConfig } from 'vite';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(projectRoot, 'index.html'),
        services: resolve(projectRoot, 'services/index.html'),
        work: resolve(projectRoot, 'work/index.html'),
        process: resolve(projectRoot, 'process/index.html'),
        about: resolve(projectRoot, 'about/index.html'),
        careers: resolve(projectRoot, 'careers/index.html'),
        contact: resolve(projectRoot, 'contact/index.html'),
      },
    },
  },
});
