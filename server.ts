import express from 'express';
import type { Request, Response, Application } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app: Application = express();
const rawPort = Number(process.env.PORT);
const nginxPort = Number(process.env.NGINX_PORT);
const PORT: number = rawPort && rawPort !== nginxPort ? rawPort : 3000;
const HOST: string = '0.0.0.0';

async function ensureClientBundle(): Promise<void> {
  const outFile = path.join(__dirname, 'dist', 'main.js');
  const isProd = process.env.NODE_ENV === 'production';

  if (isProd && fs.existsSync(outFile)) {
    return;
  }

  try {
    const esbuild = await import('esbuild');
    await esbuild.build({
      entryPoints: [path.join(__dirname, 'src', 'main.ts')],
      bundle: true,
      outfile: outFile,
      sourcemap: true,
      minify: isProd,
      target: 'es2022'
    });
  } catch (err) {
    if (!fs.existsSync(outFile)) {
      console.error('Failed to build client bundle:', err);
    }
  }
}

// Serve static assets from project root (including index.html, dist/, assets/)
app.use(express.static(__dirname));

// Return 404 for missing static assets instead of falling back to HTML
app.get(['/dist/*', '/assets/*'], (_req: Request, res: Response): void => {
  res.status(404).type('text/plain').send('Not found');
});

// Single-page application fallback
app.get('*', (_req: Request, res: Response): void => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

await ensureClientBundle();

app.listen(PORT, HOST, (): void => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});

export default app;

