import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      // Ensures standalone vanilla JS and static assets copy cleanly to dist/
      // while preserving direct local file:// opening of index.html.
      {
        name: 'copy-static-portfolio-files',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }
          const scriptSrc = path.resolve(__dirname, 'script.js');
          if (fs.existsSync(scriptSrc)) {
            fs.copyFileSync(scriptSrc, path.resolve(distDir, 'script.js'));
          }
          const assetsSrc = path.resolve(__dirname, 'assets');
          if (fs.existsSync(assetsSrc)) {
            fs.cpSync(assetsSrc, path.resolve(distDir, 'assets'), {
              recursive: true,
              force: true,
            });
          }
        },
      },
    ],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
