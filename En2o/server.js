import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, 'public')));

// Serve static files from the dist directory (for React build)
app.use(express.static(path.join(__dirname, 'dist')));

// Serve static files from the hollow-knight-main directory
app.use('/hollow-knight-main', express.static(path.join(__dirname, 'hollow-knight-main')));

// Serve the main index.html for all routes
app.get('*', (req, res) => {
  // First try to serve from dist (React build), fallback to public
  res.sendFile(path.join(__dirname, 'dist', 'index.html'), (err) => {
    if (err) {
      res.sendFile(path.join(__dirname, 'public', 'index.html'));
    }
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
