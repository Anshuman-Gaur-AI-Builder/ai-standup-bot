# ai-standup-bot

A CLI tool that turns rough bullet points into clean, structured standup updates using Claude.

## Why

Standup updates eat time. You know what you did — you just don't want to format it. This tool takes your raw notes and returns a ready-to-post update with **Yesterday**, **Today**, and **Blockers** sections. Built for engineers, PMs, and team leads who'd rather ship than wordsmith status updates.

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- An [Anthropic API key](https://console.anthropic.com/settings/keys)

## Setup

```bash
git clone https://github.com/Anshuman-Gaur-AI-Builder/ai-standup-bot.git
cd ai-standup-bot
npm install
cp .env.example .env
```

Add your API key to `.env`:

```
ANTHROPIC_API_KEY=sk-ant-...
```

## Usage

```bash
npx ts-node src/index.ts
```

### Example

```
=================================
   🤖 AI Standup Bot
=================================

📋 Enter your bullet points (one per line).
   Type "done" when finished.

  1. finished auth middleware refactor
  2. reviewed PR #42 for payment service
  3. need to write integration tests for auth
  4. waiting on DevOps for staging deploy access
  5. done
```

**Output:**

```
─────────────────────────────────
**Yesterday**
- Completed auth middleware refactor
- Reviewed PR #42 for payment service

**Today**
- Write integration tests for auth module

**Blockers**
- Waiting on DevOps for staging deploy access
─────────────────────────────────
```

## Tech Stack

- **TypeScript** — Type-safe CLI logic
- **@anthropic-ai/sdk** — Claude Sonnet 4.6 for natural language formatting
- **Node.js** — Runtime
- **dotenv** — Environment variable management

## About

Built as part of a **10-day AI builder challenge** — exploring how AI tools can replace traditional SaaS by applying skills directly to enterprise workflows. See [hello.md](hello.md) for the full vision.
