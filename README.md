<div align="center">

<img src="src/assets/logo.png" alt="Digimon logo" width="300" />

# Digimon Archive

**Search, filter and explore more than 1,400 Digimon, each with its own profile, skills and evolutions.**

![React](https://img.shields.io/badge/React-18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)

[Features](#-features) · [Getting started](#-getting-started) · [How it uses the API](#-how-it-uses-the-api) · [Project structure](#-project-structure)

</div>

---

## ✨ Features

- 🔎 **Search the whole archive** by name or number, not just the page you are on.
- 🧬 **Filter by attribute:** Vaccine, Data, Virus or Free.
- 🪪 **Open any Digimon's file** to see its large image, level, type, attribute, release year, profile, fields, skills and evolutions.
- 🗂️ **Choose your view:** a grid of cards or a compact table.
- 📄 **Browse page by page,** 20 Digimon at a time.

## 🚀 Getting started

You need [Node.js](https://nodejs.org) 20 or later. No API key is required.

```bash
git clone https://github.com/tobias-irigoyen/digimon-archive
cd digimon-archive
npm install
npm run dev
```

Then open the address shown in the terminal, usually `http://localhost:5173`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Checks the types and builds the site into `dist` |
| `npm run preview` | Serves the built site locally |
| `npm run lint` | Runs ESLint |

## 📡 How it uses the API

All the data comes from [Digi-API](https://digi-api.com). Its list of Digimon doesn't include levels or attributes, so each card needs a second request. The app keeps those requests to a minimum:

- **The list shows up after one request.** Each card asks for its own details only when it is about to appear on screen.
- **Nothing is downloaded twice.** Responses stay in memory during the visit, so going back to a page or opening a loaded Digimon needs no new requests.
- **Search waits until you stop typing** before asking the API.
- **Requests you no longer need are cancelled,** for example when you change pages quickly.

This logic lives in [`src/services/digimonApi.ts`](src/services/digimonApi.ts).

## 📁 Project structure

```text
src/
├── assets/       Logo, hero background and icons
├── components/   Cards, detail modal, search bar, hero and navigation
├── hooks/        Detail loading and on-screen detection
├── pages/        Home and Archive
└── services/     Digi-API client and request cache
```

**Also used:** [React Router](https://reactrouter.com) for navigation and [Lucide](https://lucide.dev) for icons.

## 📄 License

The code is available under the [GNU General Public License v2.0](LICENSE).

This is an unofficial fan project. Digimon and its characters and images belong to their respective owners.

---

<div align="center">

Made with 💜 by [Tobías Irigoyen](https://tobiasirigoyen.dev)

</div>
