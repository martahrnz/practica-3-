import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

function staticImportMapBridge(): Plugin {
  return {
    name: 'static-importmap-bridge',
    resolveId(source) {
      if (source === 'three' || source.startsWith('three/')) {
        return { id: source, external: true };
      }
      return null;
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const urlPath = (req.url || '/').split('?')[0];
        if (urlPath.startsWith('/js/') || urlPath.startsWith('/css/') || urlPath.startsWith('/assets/')) {
          const safePath = path.normalize(urlPath).replace(/^(\.\.(\/|\\|$))+/, '');
          const absPath = path.join(__dirname, safePath);
          if (fs.existsSync(absPath) && fs.statSync(absPath).isFile()) {
            const ext = path.extname(absPath).toLowerCase();
            const mimeMap: Record<string, string> = {
              '.js': 'application/javascript; charset=utf-8',
              '.mjs': 'application/javascript; charset=utf-8',
              '.css': 'text/css; charset=utf-8',
              '.svg': 'image/svg+xml',
              '.png': 'image/png',
              '.jpg': 'image/jpeg',
              '.json': 'application/json; charset=utf-8',
              '.md': 'text/markdown; charset=utf-8',
            };
            res.setHeader('Content-Type', mimeMap[ext] || 'application/octet-stream');
            fs.createReadStream(absPath).pipe(res);
            return;
          }
        }
        next();
      });
    },
    closeBundle(error?: Error) {
      if (error) return;
      const distDir = path.resolve(__dirname, 'dist');
      for (const dir of ['assets', 'css', 'js']) {
        const src = path.resolve(__dirname, dir);
        const dest = path.resolve(distDir, dir);
        if (fs.existsSync(distDir) && fs.existsSync(src)) {
          fs.cpSync(src, dest, { recursive: true, force: true });
        }
      }
    },
  };
}

export default defineConfig(() => ({
  plugins: [staticImportMapBridge()],
  build: {
    rollupOptions: {
      external: (id) => id === 'three' || id.startsWith('three/'),
    },
  },
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
}));
