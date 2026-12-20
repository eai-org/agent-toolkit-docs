import { defineConfig } from 'vitest/config';

export default defineConfig({
  // CI checks out agent-toolkit into ./toolkit, and its tests must not run here
  test: { include: ['tests/**/*.test.ts'] },
});
