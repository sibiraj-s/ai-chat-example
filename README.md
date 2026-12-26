# AI Chat Demo

This is a simple AI-powered chat application that runs in the command line interface (CLI). It's built using Vercel's AI SDK and Anthropic's Claude models, providing an interactive conversational experience directly in the terminal.

The conversations are stored in a local sqlite database.

## Requirements

- Node.js 22.18+, 24.11+ or 26+ (required by Prisma ORM 8)
- npm
- docker
- Anthropic API key

## Setup

Clone the repo

```bash
git clone https://github.com/sibiraj-s/ai-chat
```

Install dependencies

```bash
npm install
```

Copy the `.env.example` file to `.env` and add your Anthropic API key

```bash
cp .env.example .env
```

Start the docker container

```bash
make db
```

Create the local sqlite database (`dev.db`)

```bash
npm run db:migrate
```

If you already have a `dev.db` created with Prisma ORM 7, convert it once instead (rows are kept):

```bash
npx prisma db update --delete chats.createdAt --delete chats.updatedAt --delete messages.createdAt --delete messages.updatedAt
```

Run the app

```bash
npx tsx src/index.ts
```

## Database changes

The data model lives in `prisma/contract.prisma` (Prisma ORM 8, SQLite support is Early Access). After editing it:

```bash
npm run contract:emit            # regenerate prisma/contract.json and prisma/contract.d.ts
npm run migrate:plan -- --name <change>   # write a migration into migrations/
npm run db:migrate               # apply it to the local database
```

Commit `prisma/contract.*` and `migrations/` together.
