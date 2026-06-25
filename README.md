# DevCanvas

I built this because every portfolio template felt the same.

DevCanvas is a browser-based portfolio builder where you fill in your details on the left and watch your portfolio come alive on the right — in real time. When you're happy with it, hit export and get a single HTML file you can host anywhere.

![DevCanvas Preview](./preview.png)

---

## What it does

- **Edit & preview side by side** — split panel, resizable, no page reloads
- **Drag sections around** — reorder Hero, About, Skills, Projects, Contact however you like
- **AI writes with you** — click ✦ AI on any field and Claude generates a tagline, bio, or project description based on what you've already filled in
- **Pick your theme** — swap accent colors and fonts, preview updates instantly
- **Export to HTML** — one clean file, no frameworks, works offline

---

## Stack

React · Vite · Context API + useReducer · Anthropic Claude API · HTML5 Drag & Drop · localStorage

---

## Run it locally

```bash
git clone https://github.com/srastisachan-31/devcanvas.git
cd devcanvas
npm install
```

Add a `.env` file:
```
VITE_ANTHROPIC_API_KEY=your_key_here
```

```bash
npm run dev
```

AI features need an Anthropic API key from [console.anthropic.com](https://console.anthropic.com). The rest of the app works without it.

---

## A few decisions worth mentioning

**No Redux** — the whole app state is one object in `useReducer`. Named actions make every change traceable without the boilerplate.

**No CSS library** — theme colors are runtime values chosen by the user. Inline styles let `theme.accent` flow directly into components without fighting a stylesheet.

**No DnD library** — dropped it after a React 18 version conflict. The native HTML5 drag API handles the reorder case cleanly and cut the bundle size.

---

Made with React. Exports plain HTML.