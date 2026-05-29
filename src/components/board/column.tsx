"use client";

import { useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { MoreHorizontal, Plus, Trash2 } from "lucide-react";
import type { Column } from "@/lib/types";
import { KanbanCard } from "./card";
import { cn } from "@/lib/utils";

export function BoardColumn({
  column,
  onAddCard,
  onCardClick,
  onRename,
  onDelete,
}: {
  column: Column;
  onAddCard: () => void;
  onCardClick: (cardId: string) => void;
  onRename: (title: string) => void;
  onDelete: () => void;
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
    data: { type: "column", columnId: column.id },
  });
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(column.title);
  const [menu, setMenu] = useState(false);

  return (
    <div className="flex w-72 shrink-0 flex-col">
      <div className="mb-3 flex items-center justify-between px-1">
        {editing ? (
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={() => {
              onRename(title.trim() || column.title);
              setEditing(false);
            }}
            onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
            className="w-full rounded-md border border-line bg-bg px-2 py-1 text-sm font-semibold outline-none focus:border-brand"
          />
        ) : (
          <h3
            onDoubleClick={() => setEditing(true)}
            className="flex items-center gap-2 text-sm font-semibold"
          >
            {column.title}
            <span className="rounded-full bg-elevated px-2 py-0.5 text-xs font-normal text-muted">
              {column.cards.length}
            </span>
          </h3>
        )}

        <div className="relative">
          <button
            onClick={() => setMenu((m) => !m)}
            onBlur={() => setTimeout(() => setMenu(false), 150)}
            className="grid size-7 place-items-center rounded-md text-muted hover:bg-elevated hover:text-fg"
          >
            <MoreHorizontal className="size-4" />
          </button>
          {menu && (
            <div className="absolute right-0 top-8 z-20 w-36 rounded-lg border border-line bg-panel p-1 shadow-xl">
              <button
                onClick={() => {
                  setEditing(true);
                  setMenu(false);
                }}
                className="block w-full rounded-md px-2 py-1.5 text-left text-sm hover:bg-elevated"
              >
                Rename
              </button>
              <button
                onClick={onDelete}
                className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm text-red-500 hover:bg-red-500/10"
              >
                <Trash2 className="size-3.5" /> Delete list
              </button>
            </div>
          )}
        </div>
      </div>

      <div
        ref={setNodeRef}
        className={cn(
          "flex min-h-[120px] flex-1 flex-col gap-2.5 rounded-xl p-1 transition-colors",
          isOver && "bg-brand/5 ring-2 ring-brand/30",
        )}
      >
        <SortableContext
          items={column.cards.map((c) => c.id)}
          strategy={verticalListSortingStrategy}
        >
          {column.cards.map((card) => (
            <KanbanCard
              key={card.id}
              card={card}
              onClick={() => onCardClick(card.id)}
            />
          ))}
        </SortableContext>

        {column.cards.length === 0 && (
          <p className="px-2 py-6 text-center text-xs text-muted">
            No cards yet
          </p>
        )}
      </div>

      <button
        onClick={onAddCard}
        className="mt-2 flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-muted transition-colors hover:bg-elevated hover:text-fg"
      >
        <Plus className="size-4" /> Add card
      </button>
    </div>
  );
}
