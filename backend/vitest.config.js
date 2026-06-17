import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    setupFiles: ['./src/tests/setup.js'],
    globalSetup: ['./src/tests/globalSetup.js'],
    poolOptions: {
      threads: {
        singleThread: true
      }
    },
    hookTimeout: 30000,
  }
});
