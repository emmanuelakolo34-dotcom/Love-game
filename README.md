# LOVE CHALLENGE by akolo — AI API starter

## What this includes
- A Node.js/Express backend endpoint: `POST /api/generate-question`
- OpenAI Responses API integration for one fresh question and four answer choices
- A mobile-friendly frontend that requests AI questions
- Basic API rate limiting and input validation

## Run locally
1. Install Node.js 20+.
2. In this folder run: `npm install`
3. Copy `.env.example` to `.env`.
4. Put your OpenAI API key in `.env` as `OPENAI_API_KEY=...`.
5. Run `npm start` and open `http://localhost:3000`.

Keep `.env` private. Never paste the API key into `public/index.html`, a browser app, chat, or a public repository.

## Important
OpenAI API usage is billed separately from ChatGPT and may require API billing/credits. This starter is an AI question generator, not a complete multiplayer service. To let two people on separate phones share a room and privately sync answers, deploy the app and add a realtime database/authentication (for example Firebase or Supabase), then implement room membership and reveal logic on the server.
