import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';
import { loadEnv } from 'vite';
import fs from 'fs';

export default ({ mode }: { mode: string }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd()));

  return defineConfig({
    plugins: [sveltekit()],
    test: {
      include: ['src/**/*.{test,spec}.{js,ts}']
    },
    server: {
      // host: process.env.VITE_DEV_HOST || 'localhost',
      host: true,
      port: parseInt(process.env.VITE_DEV_PORT || '8080', 10),

    },
    build: {
      rollupOptions: {
        external: [/^\/generated\//]
      }
    }
  });
};
