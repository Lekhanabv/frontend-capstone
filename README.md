## Author
Lekhana B V
# Frontend AI Engineering Capstone

A modern web application built as a capstone project for Frontend AI Engineering — combining polished UI/UX with intelligent, AI-powered features.

## Overview

This project demonstrates end-to-end frontend engineering skills: component architecture, TypeScript, responsive design, accessibility, and real-time AI integration. It serves as a portfolio piece showcasing the ability to build production-quality interfaces that leverage large language models and streaming APIs.

## Tech Stack

- **React 19** — UI framework
- **TypeScript** — Type-safe development
- **Vite** — Fast build tooling and dev server
- **Tailwind CSS** — Utility-first styling
- **React Router** — Client-side routing
- **Vercel AI SDK** — AI streaming and chat integration
- **ESLint + Prettier** — Code quality and formatting

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v20 or later
- npm (included with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/frontend-capstone.git
cd frontend-capstone

# Install dependencies
npm install
```

### Environment Setup

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_URL` | Yes | Base URL for the API or AI proxy (e.g. `http://localhost:3000`) |
| `VITE_APP_NAME` | No | Display name shown in the UI (defaults to app title) |

> Never commit `.env` files. Only variables prefixed with `VITE_` are exposed to the client.

### Development

```bash
# Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
# Create a production build
npm run build

# Preview the production build locally
npm run preview
```

### Linting & Formatting

```bash
npm run lint      # Check for lint errors
npm run format    # Auto-format with Prettier
```

## Project Structure

```
frontend-capstone/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable UI components
│   │   └── ui/          # Primitive design-system components
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Utilities and API clients
│   ├── pages/           # Route-level page components
│   ├── types/           # Shared TypeScript types
│   ├── App.tsx          # Root component
│   └── main.tsx         # Entry point
├── .gitignore
├── CLAUDE.md            # AI assistant context
├── LICENSE
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Features

<!-- Update this section as features are implemented -->

- [ ] Project scaffolding and routing
- [ ] AI chat interface with streaming responses
- [ ] Responsive, accessible UI
- [ ] Error handling and loading states
- [ ] Production deployment

## AI Integration

This project uses the [Vercel AI SDK](https://sdk.vercel.ai/) for streaming AI responses. Key principles:

- Responses stream token-by-token for a responsive feel
- API keys are kept server-side; the client talks to a proxy endpoint
- All user input is validated before being sent to AI services

## Contributing

This is a capstone project. If you are a collaborator:

1. Create a feature branch from `main`
2. Make focused, atomic commits
3. Ensure `npm run lint` and `npm run build` pass
4. Open a pull request with a clear description

## License

This project is licensed under the [MIT License](LICENSE).

## Author

<!-- Add your name and links -->

Built as part of the Frontend AI Engineering capstone program.
