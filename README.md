# Xiaoma Personal Homepage

[![CI](https://github.com/XiaoMa-77/XiaoMa-77.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/XiaoMa-77/XiaoMa-77.github.io/actions/workflows/ci.yml)
[![Deploy Pages](https://github.com/XiaoMa-77/XiaoMa-77.github.io/actions/workflows/pages.yml/badge.svg)](https://xiaoma-77.github.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Personal portfolio and selected-project directory hosted on GitHub Pages: **[https://xiaoma-77.github.io/](https://xiaoma-77.github.io/)**.

## Features

- **Editorial Porcelain & Midnight Dual Themes**: Clean porcelain light aesthetic by default with a one-click dark mode toggle (`T`).
- **Bilingual Chinese / English UI**: Instant `中文` / `EN` switching (`L`) with `localStorage` persistence.
- **Interactive Portfolio**: Sliding pill category filters, instant keyword search (`/`), pointer-reactive spotlight & micro-tilt cards, public-project detail modal with one-click `git clone` copy, and graceful GitHub API star/fork hydration.
- **Zero Build Toolchain**: Pure HTML5, CSS3, ES modules, and optimized local WebP project previews (~290 KB total).

## Selected projects

Codex Bridges, Academic PPT, Conveyor Vision Sorter, CloudFlow, and OpenHarmony Equipment Orchestrator (private; name only). The four public projects provide source links. Other projects are not displayed.

## Local Preview

```bash
python -m http.server 8000
# Open http://localhost:8000
```

## Customization

Edit [`data/projects.js`](data/projects.js) to update profile links (`PROFILE.socials`), add new projects, or customize bilingual copy. Every push to `main` runs CI checks and automatically deploys to GitHub Pages.
