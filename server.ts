import 'dotenv/config';
import express from 'express';
import type {Request, Response} from 'express';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MEDIA_DIR = path.resolve(__dirname, 'uploads');
fs.mkdirSync(MEDIA_DIR, {recursive: true});

const EXT_TO_MIME: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
};

async function startServer() {
  const app = express();

  app.get('/api/disponibilites', (_req: Request, res: Response) => {
    const filePath = path.resolve(__dirname, 'github-pages/assets/data/disponibilites.json');
    try {
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, 'utf8');
        const parsed = JSON.parse(raw);
        res.json({
          mis_a_jour: typeof parsed?.mis_a_jour === 'string' ? parsed.mis_a_jour : '',
          dates_indisponibles: Array.isArray(parsed?.dates_indisponibles)
            ? parsed.dates_indisponibles
            : [],
          jours_fermes_hebdo: Array.isArray(parsed?.jours_fermes_hebdo)
            ? parsed.jours_fermes_hebdo
            : [],
        });
        return;
      }
    } catch {
      // Fall back to empty availability list
    }
    res.json({
      mis_a_jour: '',
      dates_indisponibles: [],
      jours_fermes_hebdo: [],
    });
  });

  app.get('/api/media/:fileName', (req: Request, res: Response) => {
    const fileName = String(req.params.fileName || '');
    if (!/^[a-zA-Z0-9_.\-]+$/.test(fileName)) {
      res.status(400).json({error: 'Nom de fichier invalide.'});
      return;
    }

    const targetPath = path.resolve(MEDIA_DIR, fileName);
    if (!targetPath.startsWith(MEDIA_DIR + path.sep) || !fs.existsSync(targetPath)) {
      res.status(404).json({error: 'Média introuvable.'});
      return;
    }

    const ext = path.extname(fileName).toLowerCase();
    const mimeType = EXT_TO_MIME[ext] || 'application/octet-stream';
    res.setHeader('Content-Type', mimeType);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.sendFile(targetPath);
  });

  app.use(express.json({limit: '2mb'}));

  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DIONTADO PRODUCTION server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
