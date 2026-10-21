# Cradles of Civilization — Interactive Web Platform

The official publication-grade static website for **Cradles of Civilization**, compiling all 72 documentary episodes across 9 seasons into a zero-latency, responsive web reading experience.

---

## 🌐 Live Deployment

* **Live Site:** [https://abhinav-knowledge-base.github.io/Cradles-of-Civilization/](https://abhinav-knowledge-base.github.io/Cradles-of-Civilization/)
* **Featured Episode (The Tablet):** [https://abhinav-knowledge-base.github.io/Cradles-of-Civilization/episodes/season-02/ep-12-the-tablet/](https://abhinav-knowledge-base.github.io/Cradles-of-Civilization/episodes/season-02/ep-12-the-tablet/)
* **Viewing Paths & Samplers:** [https://abhinav-knowledge-base.github.io/Cradles-of-Civilization/paths/](https://abhinav-knowledge-base.github.io/Cradles-of-Civilization/paths/)
* **Comparative Matrix:** [https://abhinav-knowledge-base.github.io/Cradles-of-Civilization/matrix/](https://abhinav-knowledge-base.github.io/Cradles-of-Civilization/matrix/)

---

## 🚀 Key Features

1. **All 72 Canonical Episodes Dynamic Generation:**
   - Automatically parses all 72 markdown episodes from the root repository into styled reading pages.
   - Live scroll-progress reading bar, sticky Table of Contents, archaeological logline badges, and baton navigation.
2. **Instant Client-Side Search:**
   - Press <kbd>Ctrl</kbd> + <kbd>K</kbd> anywhere on the site to search all 72 episodes instantly.
3. **Core Concepts Sampler & Syllabi:**
   - Modular paths for secondary schools and university introductory survey courses.
4. **Zero Hosting Cost:**
   - 100% static compilation deployed to GitHub Pages via automated GitHub Actions workflow (`.github/workflows/deploy.yml`).

---

## 🛠️ Technology Stack

- **Framework:** [Astro](https://astro.build/) (Static Site Generation)
- **Styling:** Bespoke Vanilla CSS (Ancient Earth & Terracotta design system, responsive layout, custom typography)
- **Deployment:** GitHub Actions $\rightarrow$ GitHub Pages

---

## 💻 Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build for production (outputs to ./dist)
npm run build

# 4. Preview production build locally
npm run preview
```
