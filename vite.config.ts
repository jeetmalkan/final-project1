import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      // Copies static pure-HTML/CSS/JS folders (css, js, assets, pages) into dist/
      // so the static site deploys directly on GitHub Pages, Vercel, or any web server.
      {
        name: 'copy-static-site-folders',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          for (const folder of ['css', 'js', 'assets', 'pages']) {
            const srcFolder = path.resolve(__dirname, folder);
            const destFolder = path.resolve(distDir, folder);
            if (fs.existsSync(distDir) && fs.existsSync(srcFolder)) {
              fs.cpSync(srcFolder, destFolder, {recursive: true, force: true});
            }
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          flights: path.resolve(__dirname, 'pages/flights.html'),
          hotels: path.resolve(__dirname, 'pages/hotels.html'),
          contact: path.resolve(__dirname, 'pages/contact.html'),
          plan: path.resolve(__dirname, 'pages/plan-your-trip.html'),
        },
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
