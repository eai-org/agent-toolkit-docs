import { defineConfig } from 'vitest/config';

// CI checks out agent-toolkit into ./toolkit, and its tests must not run here
export default defineConfig({
  test: { include: ['tests/**/*.test.ts'] },
});
