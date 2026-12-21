import { defineConfig } from 'vite';

export default defineConfig({
  build: { target: 'es2022', assetsInlineLimit: 0, sourcemap: false },
  test: { environment: 'node', css: { include: [/theme\.css/] } },
} as never);
