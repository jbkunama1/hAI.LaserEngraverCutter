# hAI.LaserEngraverCutter - Basis-Image (Platzhalter/Grundgerüst)
FROM node:20-alpine AS base

WORKDIR /app

# Platzhalter-Serverstruktur - wird schrittweise durch echte App ersetzt
COPY package.json ./
RUN if [ -f package.json ]; then npm install --omit=dev || true; fi

COPY . .

EXPOSE 8000

CMD ["node", "server.js"]
