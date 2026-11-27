/* global process, Buffer */
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import chatHandler from "./netlify/functions/chat.js";

function localNetlifyChatPlugin() {
  return {
    name: "local-netlify-chat-proxy",
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), "");
      if (env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY) {
        process.env.GEMINI_API_KEY = env.GEMINI_API_KEY;
      }

      server.middlewares.use("/.netlify/functions/chat", async (req, res) => {
        try {
          const chunks = [];
          for await (const chunk of req) chunks.push(chunk);
          const bodyText = Buffer.concat(chunks).toString("utf8");

          const request = new Request("http://localhost/.netlify/functions/chat", {
            method: req.method,
            headers: req.headers,
            body: req.method === "GET" || req.method === "HEAD" ? undefined : bodyText,
          });

          const response = await chatHandler(request);
          res.statusCode = response.status;
          response.headers.forEach((value, key) => res.setHeader(key, value));
          res.end(await response.text());
        } catch (err) {
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ message: "Local function bridge error", error: String(err) }));
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localNetlifyChatPlugin()],
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (id.includes("three") || id.includes("@react-three") || id.includes("maath")) {
            return "three-vendor";
          }
          if (id.includes("@mui") || id.includes("@emotion")) {
            return "mui-vendor";
          }
          if (id.includes("framer-motion")) {
            return "motion-vendor";
          }
          if (id.includes("react-router") || id.includes("react-dom") || id.includes("\\react\\") || id.includes("/react/")) {
            return "react-vendor";
          }
        },
      },
    },
  },
});
