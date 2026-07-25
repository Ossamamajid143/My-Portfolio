import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { generateResumePdf } from "./src/resumePdf";

async function startServer() {
  const app = express();
  app.use(express.json());
  const PORT = 3000;

  // API endpoint for dynamic PDF Resume download
  app.get("/api/resume/download", async (req, res) => {
    try {
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", 'attachment; filename="Ossama_Majid_Resume.pdf"');
      await generateResumePdf(res);
    } catch (err: any) {
      console.error("PDF Resume Generation Failed:", err);
      if (!res.headersSent) {
        res.status(500).json({ error: "Could not generate resume PDF", details: err.message });
      }
    }
  });

  // Serve static files in production or mount Vite middleware in development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const viteVersion = (await import('vite')).version;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`\n  Vite v${viteVersion} ready\n`);
    console.log(`  ➜  Local:   http://localhost:${PORT}/`);
    console.log(`  ➜  Network: http://0.0.0.0:${PORT}/`);
    console.log('');
  });
}

startServer();
