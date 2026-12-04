# Mathematics for Machine Learning — Interactive Book

An interactive, offline-first digital book reader for *Mathematics for Machine Learning* by Marc Peter Deisenroth, A. Aldo Faisal, and Cheng Soon Ong.

Designed to make studying mathematical foundations of machine learning more accessible through a modern reading experience, bilingual support, mathematical typesetting, and integrated study tools.

\<p align="center">   \<strong>English · فارسی · Bilingual\</strong> \</p>

---

## ✨ Features

### 📖 Reading Experience

- **Three Reading Modes:** English, Persian (RTL), and side-by-side bilingual reading.
- **Five Color Themes:** Customize the reading environment.
- **Responsive Interface:** Designed for a comfortable reading experience.
- **Typography:** Carefully selected fonts for both English and Persian content.

### 🧮 Mathematical Support

- **KaTeX Integration:** High-quality mathematical formula rendering.
- **Notation Reference:** Integrated mathematical notation lookup.
- **Exercise Support:** Collapsible hints and detailed solutions.

### 🔍 Study & Navigation

- **Bilingual Search:** Search across English and Persian content.
- **Bookmarks:** Save important sections for later.
- **Reading Progress:** Keep track of your learning progress.
- **PDF Viewer:** Access the companion textbook PDF locally.

### 🌐 Offline-First Architecture

- No external CDN dependencies required for the bundled reading experience.
- Fonts and KaTeX assets are included locally.
- Textbook chapters and search index are bundled with the application.
- Local server support for offline usage.

---

## 🛠️ Technology Stack

| Technology     | Purpose                       |
| -------------- | ----------------------------- |
| React 19       | User interface                |
| TypeScript     | Type safety                   |
| Vite           | Development and build tooling |
| Tailwind CSS 4 | Styling                       |
| KaTeX          | Mathematical typesetting      |
| Lucide React   | Icons                         |
| Motion         | UI animations                 |
| Express        | Local serving                 |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 22 or later
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/amirrikhtegar/Mathematics-for-Machine-Learning-md-book.git

cd Mathematics-for-Machine-Learning-md-book
```

Install dependencies:

```bash
npm install
```

### Development Mode

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### Production Build

Build the application:

```bash
npm run build
```

### Local & Offline Mode

Build and launch the local server:

```bash
npm run local
```

The application will be available at:

```text
http://localhost:4173
```

If the production build already exists, you can launch the server directly:

```bash
npm run serve
```

---

## 📦 Deployment

This project supports automated deployment through **GitHub Pages** using GitHub Actions.

The repository includes a workflow at:

```text
.github/workflows/static.yml
```

### Deployment Instructions

1. Push the project to the `main` or `master` branch.
2. Open your repository settings.
3. Navigate to **Settings → Pages**.
4. Set the deployment source to **GitHub Actions**.
5. Wait for the deployment workflow to complete.

The workflow automatically builds and deploys the application.

Both repository-based and user-based GitHub Pages paths are supported through dynamic base-path configuration.

---

## 🎯 Project Goals

The primary goal of this project is to provide a comfortable and practical environment for studying the mathematical foundations of machine learning.

Rather than being just another PDF reader, this project combines textbook content with interactive study tools, bilingual accessibility, and an offline-first experience.

---

## 📚 Reference

**Mathematics for Machine Learning**

Authors:

- Marc Peter Deisenroth
- A. Aldo Faisal
- Cheng Soon Ong

The original textbook is available at:

[https://mml-book.github.io/](https://mml-book.github.io/)

---

## 📄 License & Attribution

This repository contains an interactive reading application and associated textbook materials.

The original textbook and its contents remain subject to their respective copyright and licensing terms. Please refer to the original publication for details.

---

\<p align="center">
&#x20; Built with curiosity and a passion for mathematics.
\</p>
