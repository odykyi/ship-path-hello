import { defineConfig } from 'vite';

// Written by `flisk resource --local`: a plain Vite config, so the dev server needs no Docker, Tilt or generated files.
export default defineConfig({
  plugins: [],
  server: {
    host: 'localhost',
    port: Number(process.env.PORT ?? 3000),
    // Flisk checks and opens this exact port: if it is taken, fail instead of moving to the next one.
    strictPort: true,
  },
});
