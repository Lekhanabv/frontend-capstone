# CLAUDE.md — Project Context for AI Assistants

This file provides context for AI coding assistants working on this repository.

## Project Overview

Frontend AI Engineering capstone project — a modern web application that integrates AI capabilities into a polished, production-quality frontend experience.

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | React 19 |
| **Language** | TypeScript (strict mode) |
| **Build Tool** | Vite |
| **Styling** | Tailwind CSS |
| **Routing** | React Router |
| **State** | React hooks + Context (Zustand if global state grows) |
| **AI Integration** | Vercel AI SDK |
| **HTTP Client** | Fetch API / native browser APIs |
| **Linting** | ESLint + Prettier |
| **Package Manager** | npm |

## Project Structure

```
src/
├── components/     # Reusable UI components
│   └── ui/         # Primitive/design-system components
├── hooks/          # Custom React hooks
├── lib/            # Utilities, API clients, helpers
├── pages/          # Route-level page components
├── types/          # Shared TypeScript types and interfaces
├── App.tsx         # Root application component
└── main.tsx        # Application entry point
```

## Coding Conventions

### TypeScript

- Enable strict mode; avoid `any` — use `unknown` and narrow with type guards.
- Prefer `interface` for object shapes; use `type` for unions, intersections, and utility types.
- Export types alongside the modules that define them.
- Use explicit return types on exported functions and hooks.

### React

- Use functional components and hooks exclusively — no class components.
- Co-locate component-specific types, styles, and tests near the component.
- Keep components small and focused; extract logic into custom hooks.
- Prefer composition over prop drilling; use Context sparingly.
- Name event handlers `handle*` (e.g., `handleSubmit`, `handleClick`).
- Use `useCallback` and `useMemo` only when there is a measurable performance need.

### Styling

- Use Tailwind CSS utility classes; avoid inline styles.
- Extract repeated utility patterns into component-level abstractions or `@apply` in CSS modules when justified.
- Follow mobile-first responsive design (`sm:`, `md:`, `lg:` breakpoints).
- Maintain accessible color contrast (WCAG AA minimum).

### File Naming

- Components: `PascalCase.tsx` (e.g., `ChatMessage.tsx`)
- Hooks: `useCamelCase.ts` (e.g., `useChatStream.ts`)
- Utilities/types: `camelCase.ts` or `kebab-case.ts`
- Test files: `ComponentName.test.tsx` adjacent to the source file

### Imports

- Order: external packages → internal aliases → relative imports.
- Use path aliases (`@/components`, `@/lib`) once configured in `tsconfig.json`.
- Avoid default exports for utilities; prefer named exports for better refactoring.

### AI Integration

- Stream responses using the Vercel AI SDK; never block the UI on long-running requests.
- Show loading, streaming, and error states explicitly in the UI.
- Sanitize and validate all user input before sending to AI endpoints.
- Never expose API keys in client-side code — use environment variables and server-side proxies when needed.

### Error Handling

- Wrap async operations in try/catch; surface user-friendly error messages.
- Log errors to the console in development; use structured error boundaries in React.
- Fail gracefully — degraded UI is better than a blank screen.

### Accessibility

- Use semantic HTML elements (`<button>`, `<nav>`, `<main>`, etc.).
- Include `aria-*` attributes where native semantics are insufficient.
- Ensure keyboard navigation works for all interactive elements.
- Provide alt text for images and labels for form inputs.

### Git & Commits

- Write clear, imperative commit messages (e.g., "Add chat streaming hook", "Fix message list scroll").
- Keep commits atomic — one logical change per commit.
- Do not commit `.env` files, `node_modules`, or build artifacts.

## Environment Variables

Prefix client-exposed variables with `VITE_`:

```
VITE_API_URL=
VITE_APP_NAME=
```

Server-side or sensitive keys must never use the `VITE_` prefix.

## Commands

```bash
npm install       # Install dependencies
npm run dev       # Start development server
npm run build     # Production build
npm run preview   # Preview production build locally
npm run lint      # Run ESLint
npm run format    # Run Prettier
```

## When Making Changes

1. Read surrounding code before editing — match existing patterns.
2. Keep diffs minimal and focused on the task at hand.
3. Do not add unnecessary abstractions or dependencies.
4. Verify TypeScript compiles without errors after changes.
5. Test interactive features manually in the browser during development.

## Project Rules Learned

1. Always validate user input using React Hook Form and Zod before submitting forms.
2. Keep reusable UI components inside the `src/components/ui` directory to maintain consistency.
3. Test the application locally with Vite and verify form validation before committing changes.