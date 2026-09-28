// Minimaler Platzhalter-Server, damit das Image direkt lauffähig ist.
const http = require("http");

const PORT = process.env.PORT || 8000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(`<!DOCTYPE html>
  <html lang="de"><head><meta charset="UTF-8"><title>hAI.LaserEngraverCutter</title></head>
  <body style="font-family: sans-serif; background:#0f0c29; color:#f5f5f5; text-align:center; padding-top:4rem;">
    <h1>🔥 hAI.LaserEngraverCutter</h1>
    <p>Platzhalter-Server läuft. Die eigentliche Steuer-/CAM-Oberfläche folgt.</p>
  </body></html>`);
});

server.listen(PORT, () => {
  console.log(`hAI.LaserEngraverCutter Platzhalter läuft auf Port ${PORT}`);
});
