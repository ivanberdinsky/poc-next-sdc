import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: true,
  clean: true,
  target: 'es2022',
  external: ['react', 'react/jsx-runtime'],
  // Components without hooks/state work as React Server Components as-is.
  // Interactive ones will need their own entry with a 'use client' banner.
});
