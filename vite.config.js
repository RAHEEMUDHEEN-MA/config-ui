import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import jsconfigPaths from 'vite-jsconfig-paths';
import envCompatible from 'vite-plugin-env-compatible';
import svgr from 'vite-plugin-svgr';
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  plugins: [
    react(),
    jsconfigPaths(),
    envCompatible({ prefix: 'REACT_APP_' }),
    svgr(),
    visualizer(),
  ],
  build: {
    outDir: 'build',
  },
  server: {
    port: 3000,
    open: true,
    allowedHosts: true,
  },
});
