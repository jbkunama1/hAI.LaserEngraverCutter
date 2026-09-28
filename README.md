# 🔥 hAI.LaserEngraverCutter

<p align="center">
  <img src="docs/assets/logo-placeholder.svg" alt="hAI.LaserEngraverCutter Logo" width="160"/>
</p>

<p align="center">
  <b>🎯 Web-basierte Steuer- & CAM-Software für Lasercutter & -gravierer</b><br/>
  Inspiriert von <a href="https://github.com/LaserWeb/LaserWeb4">LaserWeb4</a> · Neu gedacht für Docker, Portainer & Self-Hosting 🚀
</p>

<p align="center">
  <a href="https://github.com/jbkunama1/hAI.LaserEngraverCutter/actions/workflows/docker-publish.yml">
    <img src="https://github.com/jbkunama1/hAI.LaserEngraverCutter/actions/workflows/docker-publish.yml/badge.svg" alt="Build & Push"/>
  </a>
  <a href="https://github.com/jbkunama1/hAI.LaserEngraverCutter/pkgs/container/hai.laserengravercutter">
    <img src="https://img.shields.io/badge/ghcr.io-container-blue?logo=docker" alt="GHCR Image"/>
  </a>
  <a href="https://github.com/jbkunama1/hAI.LaserEngraverCutter/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/jbkunama1/hAI.LaserEngraverCutter" alt="License"/>
  </a>
  <img src="https://img.shields.io/github/last-commit/jbkunama1/hAI.LaserEngraverCutter" alt="Last Commit"/>
  <img src="https://img.shields.io/github/languages/top/jbkunama1/hAI.LaserEngraverCutter" alt="Top Language"/>
  <img src="https://img.shields.io/github/stars/jbkunama1/hAI.LaserEngraverCutter?style=social" alt="Stars"/>
</p>

<p align="center">
  <a href="https://jbkunama1.github.io/hAI.LaserEngraverCutter/">🌐 Projektseite (GitHub Pages)</a> ·
  <a href="#-features">✨ Features</a> ·
  <a href="#-installation">⚙️ Installation</a> ·
  <a href="#-roadmap">🗺️ Roadmap</a>
</p>

---

## 📖 Überblick

**hAI.LaserEngraverCutter** ist eine selbstgehostete, webbasierte Steuerungs- und CAM-Oberfläche für Lasercutter/-gravierer (Grbl, Grbl-ESP32, Smoothieware u. a.). Das Projekt orientiert sich konzeptionell an [LaserWeb4](https://github.com/LaserWeb/LaserWeb4), wird aber von Grund auf für moderne Container-Deployments (Docker/Portainer) und den Betrieb im eigenen Homelab entwickelt.

> 🧪 **Status:** Frühe Entwicklungsphase – Grundgerüst, CI/CD und Container-Pipeline stehen, die eigentliche CAM-/Steuerlogik folgt schrittweise.

## ✨ Features

- 🖥️ **Web-UI** – Steuerung direkt aus dem Browser, mobilfreundlich
- 🔌 **Firmware-Support (geplant)** – Grbl, Grbl-ESP32, Smoothieware
- 🐳 **Container-first** – fertiges Image auf `ghcr.io`, ideal für Portainer-Stacks
- ♻️ **CI/CD** – automatischer Build & Push bei jedem Push auf `main`
- 📊 **Logging & Health-Checks** – für stabile Dauerbetriebe im Homelab
- 🧩 **Modular** – Grundlage für spätere KI-gestützte Auto-Layout/Nesting-Funktionen (hAI-Bezug)

## 🖼️ Vorschau

<p align="center">
  <img src="docs/assets/screenshot-placeholder.svg" alt="Screenshot Platzhalter" width="640"/>
</p>

## ⚙️ Installation

### 🐳 Docker (Portainer-Stack)

```yaml
version: "3.8"
services:
  laserengravercutter:
    image: ghcr.io/jbkunama1/hai.laserengravercutter:latest
    container_name: hai-laserengravercutter
    restart: unless-stopped
    ports:
      - "8000:8000"
    devices:
      - "/dev/ttyUSB0:/dev/ttyUSB0"   # ggf. anpassen an deinen Controller
    environment:
      - TZ=Europe/Berlin
    volumes:
      - hai_laser_data:/data

volumes:
  hai_laser_data:
```

1. In Portainer unter **Stacks → Add Stack** einfügen.
2. `image:` bei Bedarf auf einen konkreten Tag/Commit pinnen.
3. Deploy – die UI ist danach unter `http://<host>:8000` erreichbar.

### 🛠️ Lokaler Build

```bash
git clone https://github.com/jbkunama1/hAI.LaserEngraverCutter.git
cd hAI.LaserEngraverCutter
docker build -t hai-laserengravercutter:dev .
docker run -it --rm -p 8000:8000 hai-laserengravercutter:dev
```

## 🔩 Unterstützte Firmware (geplant)

| Firmware              | Status      | Raster-Performance | CNC-Unterstützung |
|-----------------------|:-----------:|:-------------------:|:------------------:|
| Grbl > v1.1f          | 🟡 geplant  | Gut                  | Gut                 |
| Grbl-ESP32            | 🟡 geplant  | Sehr gut             | Gut                 |
| Smoothieware          | 🟡 geplant  | Okay                 | Okay                |
| Marlin                | 🔵 später   | Unbekannt            | Nein                |

## 🗺️ Roadmap

- [x] Repository & CI/CD-Grundgerüst
- [x] GHCR-Image-Pipeline
- [ ] Serielle Verbindung zu Grbl/Grbl-ESP32
- [ ] G-Code-Vorschau & Job-Queue
- [ ] Raster-/Vektor-Import (SVG, PNG)
- [ ] KI-gestützte Layout-Optimierung (hAI-Integration)

## 🤝 Contributing

Pull Requests sind willkommen! Bitte Issues für größere Änderungen zuerst öffnen.

1. Fork erstellen
2. Feature-Branch anlegen (`git checkout -b feature/mein-feature`)
3. Commit & Push
4. Pull Request öffnen

## 📜 Lizenz

Veröffentlicht unter der [MIT-Lizenz](LICENSE). Konzeptionell inspiriert durch [LaserWeb/LaserWeb4](https://github.com/LaserWeb/LaserWeb4) (AGPL-3.0) – kein Quellcode übernommen.

---

<p align="center">Made with ❤️ and 🔥 by <a href="https://github.com/jbkunama1">@jbkunama1</a></p>
