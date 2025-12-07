---
trigger: always_on
---

## Project Overview
This is a single-page portfolio website for Ritham Natani (AI Engineer).
- **Goal:** Minimalist design, high performance, single-file logic where possible.
- **Key Feature:** An AI Chatbot powered by Vercel AI SDK that answers questions about Ritham using a hardcoded resume context.

## Tech Stack (STRICT VERSIONS)
- **Framework:** SvelteKit 2.0 (using **Svelte 4 Syntax**).
  - ❌ DO NOT use Svelte 5 Runes (`$state`, `$derived`, `$effect`).
  - ✅ USE Svelte 4 reactivity (`let count`, `$: double = count * 2`).
- **Styling:** Tailwind CSS v3.4 + DaisyUI v4.
  - Use utility classes over custom CSS.
  - Use DaisyUI components (`btn`, `card`, `timeline`) for layout speed.
- **AI Logic:** Vercel AI SDK (Core v3).
  - Client: `useChat` from `ai/svelte`.
  - Server: `OpenAIStream` from `ai`.
- **Database:** NONE. All data is hardcoded strings in `+server.js`.

## Coding Guidelines
1. **Conciseness:** Prioritize the least amount of code possible.
2. **File Structure:** - Frontend: `src/routes/+page.svelte` (Everything visible).
   - Backend: `src/routes/api/chat/+server.js` (Streaming endpoint).
3. **No Bloat:** Do not install extra libraries for icons, animations, or state management unless explicitly asked. Use what is built into SvelteKit and DaisyUI.

## Common Commands
- **Dev Server:** `npm run dev`
- **Build:** `npm run build`