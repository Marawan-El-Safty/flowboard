# Flowboard

A kanban board, like Trello. You drag cards between lists, click one to edit its
details, filter by priority, and search. I built it to show the harder frontend
side of things — real drag-and-drop that feels right, with cards moving live
between columns as you drag.

It saves to your browser so your changes stick between visits, and there's no
sign-up or setup to try it. It's also wired to optionally sync to a Postgres
database through Supabase if you want real accounts (the schema and the data
layer for that are included).

**Live:** https://flowboard-theta-two.vercel.app

## Screenshots

![Board](docs/board-dark.png)
![Card editor](docs/card-dialog.png)
![Light mode](docs/board-light.png)

## What you can do

- Drag cards within a list to reorder, or across lists — they move live as you drag
- Add, edit, and delete cards (title, description, priority, labels, assignee, due date)
- Add, rename, and delete lists
- Filter by priority and search across titles, descriptions, and labels
- Light / dark mode, works on mobile
- Everything persists in the browser; reset to the demo board anytime

## How it's built

- **Next.js 14 + TypeScript + Tailwind CSS**
- **@dnd-kit** for accessible drag-and-drop (keyboard-draggable too)
- **Framer Motion** for the dialog and small animations
- Board state lives in one hook (`src/hooks/use-board.ts`). It persists to
  localStorage today, but its shape matches `supabase/schema.sql`, so moving to
  a real database only touches that one file.

## Running it

```bash
npm install
npm run dev
```

No keys needed. To enable cloud sync, run `supabase/schema.sql` in a Supabase
project and set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
