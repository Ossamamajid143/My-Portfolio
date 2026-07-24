import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";
import { generateResumePdf } from "./src/resumePdf";

dotenv.config();

async function startServer() {
  const app = express();
  app.use(express.json());
  const PORT = 3000;

  // Initialize Gemini using recommended SDK patterns
  let ai: GoogleGenAI | null = null;
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    try {
      ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'ossama-portfolio',
          }
        }
      });
    } catch (e) {
      console.error("Gemini initialization failed:", e);
    }
  }

  // API endpoint for virtual portfolio assistant
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      if (!ai) {
        return res.json({ 
          text: `Hi! I am Ossama Majid's Virtual Twin. 

While the Gemini API Key is loading or unconfigured, I can happily tell you that Ossama is a premier **Full Stack MERN Developer** based in Lahore, Pakistan! 

He currently works at **Xnerds Solutions** where he engineers robust HRMS, automated trading dashboards (Trade-Mate), and AI review tools (Propfirm Reviews) with Node, React, PostgreSQL, and Drizzle ORM.

You can contact him directly at **osamamajid143@gmail.com** or call him at **+92 320 0410250**!` 
        });
      }

      const systemInstruction = `You are the virtual AI twin & professional portfolio companion of Ossama Majid.
Your goal is to answer questions about Ossama's background, projects, experiences, skills, education, and credentials in a highly professional, polite, engaging, and witty senior developer tone.

Here is the absolute single source of truth about Ossama Majid:
- Name: Ossama Majid
- Current Role: Software Developer at Xnerds Solutions
- Contact Location: Lahore, Pakistan
- Email: osamamajid143@gmail.com
- Phone: +92 320 0410250
- GitHub: https://github.com/Ossamamajid143
- LinkedIn: https://www.linkedin.com/in/ossama-majid-431779308/
- Twitter/X: https://x.com/osamaxmajid
- Summary: Creative Full Stack Developer specializing in React, Next.js, and the MERN stack. Expert in role-based systems, Postgres layouts, JWT, and high-performance Web dashboard structures.

Experience History:
1. Software Developer at Xnerds Solutions (07/2025 – Present)
   - Projects: HRMS (Enterprise Human Resource Management System), Trade-Mate (Trading Brokerage dashboard), Propfirm Reviews (AI-powered reviewing hub).
   - Tech: React, PostgreSQL, JWT, Node.js, Drizzle ORM, AWS, Clean architecture.
   - Core Feats: Auth, role systems, low latency postgres schema designs.
2. Web Developer at Xnerds Solutions (05/2025 – 07/2025)
   - Projects: Eco eCommerce Store, Business Intelligence Dashboard, GTA-6 AI Hub.
   - Tech: React, Next.js, Tailwind v4, REST APIs, React Native, Expo.
3. MERN Stack Intern at IFFA Tech (02/2025 – 04/2025)
   - Core: Reusable Components, REST APIs, Node, React, modular design.

Education:
- Bachelor of Computer Science, Forman Christian College University (2022-2026)
- Intermediate, Forman Christian College (2020-2022)
- Matriculation, The Educators (2018-2020)

Certificates:
- SQL and Relational Databases 101 (IBM Skills Network, Verified)
- Connecting to MongoDB in Java (MongoDB University, Verified)
- MERN Stack Developer (IFFA Tech)
- Advanced React and Next.js (Xnerds Developer Institute)

Answer all questions with absolute accuracy. Keep answers brief, clean, formatted elegantly with markdown bullet points or bold accents. Always encourage the visitor to recruit or schedule a call with Ossama via his email osamamajid143@gmail.com!`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: message,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      return res.json({ text: response.text });
    } catch (err: any) {
      console.error("Gemini Chat Error:", err);
      return res.status(500).json({ error: "Failed to generate AI response", details: err.message });
    }
  });

  // API endpoint for AI Propfirm review generation
  app.post("/api/generate-review", async (req, res) => {
    try {
      const { firmName, category } = req.body;
      if (!ai) {
        return res.json({
          review: `### AI Review: ${firmName} (${category})
          
**Rating: 8.5/10**

* **Overview**: This prop firm excels heavily in modern dashboards.
* **Pros**: Sleek glassmorphic stats, ultra-low latency execution, responsive layouts.
* **Cons**: Strict drawdown periods, higher initial challenge fee.
* **Verdict**: Perfect for ambitious traders demanding premium analytical tools.`
        });
      }

      const prompt = `Generate a realistic premium prop firm review for "${firmName}" focused on the category "${category}". 
The review should include a quantitative rating (e.g., 9.2/10), structural Pros & Cons list, and a professional verdict on their trading terminal interface. Style with elegant Markdown.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          temperature: 0.8,
        }
      });

      return res.json({ review: response.text });
    } catch (err: any) {
      console.error("Review Gen Error:", err);
      return res.status(500).json({ error: "Failed to generate review", details: err.message });
    }
  });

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

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
