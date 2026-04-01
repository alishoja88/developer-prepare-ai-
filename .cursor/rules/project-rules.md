---
alwaysApply: true
---

# DevPrep AI — Cursor Rules

## Project
AI-powered frontend interview coach.
Stack: Next.js 16 · TypeScript 5 · Tailwind CSS v4 · OpenAI API · Zustand · Framer Motion · Recharts

## Theme & Colors
- Page background: #0F1117
- Card background: #1C1E26
- Input background: #13151F
- Border: #2A2D3A
- Primary accent: #7C3AED (purple)
- Primary hover: #6D28D9
- Success: #10B981 (green)
- Danger: #EF4444 (red)
- Warning: #F59E0B (yellow)
- Text primary: #FFFFFF
- Text secondary: #9CA3AF
- Text muted: #6B7280

## Fonts
- UI font: Inter (var(--font-inter))
- Code/answers: JetBrains Mono (var(--font-mono))
- Use font-mono for all textarea answers and code blocks

## Strict Coding Rules
- NEVER use useState for global/shared state — always Zustand
- NEVER call OpenAI API from client components — use Next.js API routes only
- ALWAYS stream OpenAI responses using ReadableStream
- ALWAYS use cn() from lib/utils.ts for conditional classNames
- ALWAYS add "use client" only where hooks or animations are needed
- NEVER use any TypeScript type — strict mode always
- NEVER use inline styles — Tailwind classes only
- NEVER make a component longer than 80 lines — split into smaller ones
- ALWAYS handle loading, error, and empty states in every component

## Folder Structure Rules
- API routes → src/app/api/
- Global state → src/store/
- Shared TypeScript types → src/types/index.ts
- OpenAI config → src/lib/openai.ts
- cn() utility → src/lib/utils.ts
- Constants (topics, levels) → src/constants/index.ts
- Shared UI → src/components/ui/
- Page components → src/components/{page-name}/

## Component Rules
- Each component = one file, one responsibility
- Props must be fully typed with TypeScript interfaces
- Export as default
- "use client" only when using hooks or Framer Motion
- Server components preferred for static/data sections

## OpenAI Rules
- Model: gpt-4o
- Always use streaming (not single response)
- Temperature: 0.7 for questions, 0.3 for feedback
- Always handle API errors gracefully
- Never expose API key on client side
- Always add try/catch on every API call

## Zustand Store Rules
- One store file: src/store/sessionStore.ts
- Store contains: config, questions, answers, scores, currentIndex
- No API calls inside store — only state mutations
- Reset store when starting new session

## Animation Rules (Framer Motion)
- Page transitions: fade + slight y movement
- Cards: subtle scale on hover (1.02)
- Buttons: whileTap scale(0.97)
- Streaming text: appears word by word naturally
- Never animate layout shifts

## Efficiency Rules
- Build one component at a time
- Always verify TypeScript before moving to next
- Split large components immediately (over 80 lines)
- Reuse existing components — never duplicate
- Check project-rules before every task
