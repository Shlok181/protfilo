import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Example API route for portfolio data (if not using Firestore directly)
  // But we will use Firestore. This is just for demonstration or proxying.
  app.get("/api/projects", (req, res) => {
    res.json([
      {
        id: "1",
        title: "AI Task Planner",
        description: "A smart task manager powered by Gemini.",
        tech: ["React", "Firebase", "Gemini API"],
        image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&q=80&w=800",
        github: "https://github.com"
      },
      {
        id: "2",
        title: "E-Commerce Platform",
        description: "Modern headless architecture with high performance.",
        tech: ["Next.js", "Stripe", "PostgreSQL"],
        image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800",
        github: "https://github.com"
      }
    ]);
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Correctly serve static files in Express v4/v5
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
