"use client";

import { useState } from "react";
import { KanbanSquare, RotateCcw, Search } from "lucide-react";
import { useBoard } from "@/hooks/use-board";
import { PRIORITIES, type Card, type Priority } from "@/lib/types";
import { FlowBoard } from "@/components/board/board";
import { CardDialog, type DialogState } from "@/components/board/card-dialog";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Page() {
  const {
    board,
    ready,
    setBoard,
    addCard,
    updateCard,
    deleteCard,
    addColumn,
    renameColumn,
    deleteColumn,
    resetBoard,
  } = useBoard();

  const [query, setQuery] = useState("");
  const [priority, setPriority] = useState<Priority | "All">("All");
  const [dialog, setDialog] = useState<DialogState | null>(null);

  function openNew(columnId: string) {
    setDialog({ columnId });
  }
  function openEdit(columnId: string, cardId: string) {
    const card = board
      .find((c) => c.id === columnId)
      ?.cards.find((c) => c.id === cardId);
    if (card) setDialog({ columnId, card });
  }
  function save(columnId: string, data: Omit<Card, "id">, id?: string) {
    if (id) updateCard(id, data);
    else addCard(columnId, data);
  }

  const total = board.reduce((n, c) => n + c.cards.length, 0);

  return (
    <div className="flex h-screen flex-col">
      {/* Header */}
      <header className="border-b border-line bg-panel/80 px-4 py-3 backdrop-blur-xl sm:px-6">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-lg bg-brand text-white">
            <KanbanSquare className="size-5" />
          </span>
          <div className="mr-auto">
            <h1 className="font-semibold leading-tight">Flowboard</h1>
            <p className="text-xs text-muted">{total} cards · Product Launch</p>
          </div>

          <div className="hidden items-center gap-2 rounded-lg border border-line bg-bg px-3 py-2 text-sm md:flex">
            <Search className="size-4 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search cards…"
              className="w-44 bg-transparent outline-none placeholder:text-muted"
            />
          </div>

          <Button variant="ghost" size="icon" onClick={resetBoard} title="Reset board">
            <RotateCcw />
          </Button>
          <ThemeToggle />
        </div>

        {/* Mobile search + priority filter */}
        <div className="mt-3 flex items-center gap-2 overflow-x-auto scroll-thin">
          <div className="flex items-center gap-2 rounded-lg border border-line bg-bg px-3 py-1.5 text-sm md:hidden">
            <Search className="size-4 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search…"
              className="w-32 bg-transparent outline-none placeholder:text-muted"
            />
          </div>
          {(["All", ...PRIORITIES] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPriority(p)}
              className={cn(
                "shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors",
                priority === p
                  ? "bg-brand text-white"
                  : "bg-elevated text-muted hover:text-fg",
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </header>

      {/* Board */}
      <main className="flex-1 overflow-hidden p-4 sm:p-6">
        {ready && (
          <FlowBoard
            board={board}
            setBoard={setBoard}
            query={query}
            priority={priority}
            onAddCard={openNew}
            onCardClick={openEdit}
            onRenameColumn={renameColumn}
            onDeleteColumn={deleteColumn}
            onAddColumn={() => addColumn("New list")}
          />
        )}
      </main>

      <CardDialog
        state={dialog}
        onClose={() => setDialog(null)}
        onSave={save}
        onDelete={deleteCard}
      />
    </div>
  );
}
