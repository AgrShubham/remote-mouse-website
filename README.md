<div align="center">
  <img src="public/app-icon.png" alt="Remote Trackpad Pro Icon" width="88" height="88" />
  <h1>Remote Trackpad Pro — Website</h1>
  <p>
    <strong>Official product website, 3D screen showcase, narrated demo video, and v2.0.0 download portal for Remote Trackpad &amp; Gamepad Pro.</strong>
  </p>
  <p>
    <a href="https://remotemousewebsite.vercel.app">
      <img src="https://img.shields.io/badge/Live_Site-Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Live Site on Vercel" />
    </a>
    <a href="https://github.com/AgrShubham/Remote-trackpad-app/releases/tag/v2.0.0">
      <img src="https://img.shields.io/badge/release-v2.0.0-2dd4bf?style=flat-square" alt="Release v2.0.0" />
    </a>
    <img src="https://img.shields.io/badge/React-18.3-61dafb?style=flat-square&logo=react&logoColor=white" alt="React 18.3" />
    <img src="https://img.shields.io/badge/TypeScript-5.6-3178c6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.6" />
    <img src="https://img.shields.io/badge/Vite-5.4-646cff?style=flat-square&logo=vite&logoColor=white" alt="Vite 5.4" />
  </p>
  <p>
    <a href="https://remotemousewebsite.vercel.app">Live Site</a> •
    <a href="#features">Features</a> •
    <a href="#project-structure">Project Structure</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#companion-repository">Companion App</a>
  </p>
</div>

---

## Overview

This repository contains the official website and release portal for **[Remote Trackpad & Gamepad Pro](https://github.com/AgrShubham/Remote-trackpad-app)**—a zero-cloud local Wi-Fi controller that turns an Android phone into a wireless trackpad, Gboard-layout keyboard, landscape dual-stick gamepad, screen mirror, HD webcam, and studio media deck for **Windows** and **Android TV** (with **macOS** and **iOS** in development).

<div align="center">
  <img src="public/og-banner.jpg" alt="Remote Trackpad Pro Banner" width="760" />
</div>

## Features

- **3D Auto-Moving Screen Carousel (`HeroCarousel.tsx`)**
  - Visual-first 3D perspective coverflow showcasing all 9 app screens (`Control Hub`, `Trackpad`, `Keyboard`, `Show on PC`, landscape `Gamepad`, `Media`, `Slides`, `Macros`, `Settings`) with left/right arrow buttons, touch swipe, hover/focus pause, and an accessible Pause/Play toggle.
- **Interactive Feature Explorer (`FeaturePanel.tsx`)**
  - Tabbed feature breakdown with real `v2.0.0` screenshots across Trackpad, Keyboard, Show on PC, Gamepad (landscape), Media, Slides, Macros, Settings, and Hub & TV (collapses into a swipeable pill rail on mobile).
- **Narrated 1080p60 Demo Video Section (`#video-demo`)**
  - Embedded Full HD walkthrough (`public/demo-v2.mp4`) with `public/demo-poster.jpg` covering all real-world use cases.
- **Antigravity-Style Magnetic Particle Canvas (`DotMatrixCanvas.tsx`)**
  - DPR-aware HTML5 `<canvas>` with spring-damper physics (`480` stratified particles) that form an orbiting, radially aligned magnetic halo around the hovered pointer while keeping the headline legible.
- **v2.0.0 Release Center & Setup Guide (`#downloads`)**
  - Direct download cards for Android APK (`app-release.apk`), Windows Server (`RemoteMouseServer.exe`), and Android TV (`android-tv-server.apk`), in-development badges for iOS & macOS, and a compact collapsible Windows Firewall / ADB setup guide.

## Project Structure

```text
remote_mouse_website/
├── public/
│   ├── app-icon.png              # Brand & favicon asset
│   ├── demo-poster.jpg           # Demo video poster frame
│   ├── demo-v2.mp4               # 1080p60 v2.0.0 narrated walkthrough
│   ├── og-banner.jpg             # Social preview banner
│   └── screenshots/              # v2.0.0 app screenshots
├── src/
│   ├── components/
│   ├── DotMatrixCanvas.tsx       # Antigravity-style magnetic halo particle canvas
│   ├── FeaturePanel.tsx          # Interactive tabbed feature showcase
│   ├── HeroCarousel.tsx          # 3D perspective carousel with arrows & pause toggle
│   └── Navbar.tsx                # Sticky header, mobile drawer & theme toggle
│   ├── App.tsx                   # Main page sections, downloads, setup & footer
│   ├── index.css                 # Light/dark tokens, 3D carousel & responsive styles
│   └── main.tsx                  # React root entry point
├── DESIGN_PRINCIPLES.md          # Editorial & anti-AI-slop UI specification
├── index.html                    # Document shell, meta tags, OG tags & font links
├── package.json                  # Project metadata (v2.0.0) and npm scripts
└── vite.config.ts                # Vite build configuration
```

## Getting Started

```bash
npm install
npm run dev       # Start local dev server
npm run build     # Type-check (tsc) and build production bundle
```

## Companion Repository

- **App, Windows Server & Android TV Server**: [AgrShubham/Remote-trackpad-app](https://github.com/AgrShubham/Remote-trackpad-app)
- **Live Website**: [remotemousewebsite.vercel.app](https://remotemousewebsite.vercel.app)

---

<div align="center">
  <sub>Built with love by <a href="https://github.com/AgrShubham">Shubham Agrawal</a>.</sub>
</div>
