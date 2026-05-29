"use client";

import { useMemo, useState } from "react";
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { Plus } from "lucide-react";
import type { Board, Card, Priority } from "@/lib/types";
import { BoardColumn } from "./column";
import { KanbanCard } from "./card";

interface Props {
  board: Board;
  setBoard: (b: Board) => void;
  query: string;
  priority: Priority | "All";
  onAddCard: (columnId: string) => void;
  onCardClick: (columnId: string, cardId: string) => void;
  onRenameColumn: (id: string, title: string) => void;
  onDeleteColumn: (id: string) => void;
  onAddColumn: () => void;
}

function locate(board: Board, cardId: string) {
  for (const col of board) {
    const idx = col.cards.findIndex((c) => c.id === cardId);
    if (idx !== -1) return { col, idx };
  }
  return null;
}

export function FlowBoard({
  board,
  setBoard,
  query,
  priority,
  onAddCard,
  onCardClick,
  onRenameColumn,
  onDeleteColumn,
  onAddColumn,
}: Props) {
  const [active, setActive] = useState<Card | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  // Filtered view for rendering (DnD still mutates the full board by id).
  const view = useMemo(() => {
    const q = query.trim().toLowerCase();
    return board.map((col) => ({
      ...col,
      cards: col.cards.filter(
        (c) =>
          (priority === "All" || c.priority === priority) &&
          (!q ||
            c.title.toLowerCase().includes(q) ||
            c.description?.toLowerCase().includes(q) ||
            c.labels.some((l) => l.toLowerCase().includes(q))),
      ),
    }));
  }, [board, query, priority]);

  function columnIdOf(overId: string): string | null {
    if (board.some((c) => c.id === overId)) return overId;
    return locate(board, overId)?.col.id ?? null;
  }

  function onDragStart(e: DragStartEvent) {
    const found = locate(board, String(e.active.id));
    setActive(found ? found.col.cards[found.idx] : null);
  }

  function onDragOver(e: DragOverEvent) {
    const { active: a, over } = e;
    if (!over) return;
    const activeId = String(a.id);
    const overCol = columnIdOf(String(over.id));
    const from = locate(board, activeId);
    if (!from || !overCol || from.col.id === overCol) return;

    // Move card to the end of the target column (live cross-column move).
    const next = board.map((c) => ({ ...c, cards: [...c.cards] }));
    const src = next.find((c) => c.id === from.col.id)!;
    const dst = next.find((c) => c.id === overCol)!;
    const [moved] = src.cards.splice(
      src.cards.findIndex((c) => c.id === activeId),
      1,
    );
    dst.cards.push(moved);
    setBoard(next);
  }

  function onDragEnd(e: DragEndEvent) {
    const { active: a, over } = e;
    setActive(null);
    if (!over) return;
    const activeId = String(a.id);
    const from = locate(board, activeId);
    const to = locate(board, String(over.id));
    if (!from) return;
    // Reorder within the same column.
    if (to && from.col.id === to.col.id && from.idx !== to.idx) {
      const next = board.map((c) =>
        c.id === from.col.id
          ? { ...c, cards: arrayMove(c.cards, from.idx, to.idx) }
          : c,
      );
      setBoard(next);
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragEnd={onDragEnd}
    >
      <div className="flex gap-5 overflow-x-auto scroll-thin px-1 pb-4">
        {view.map((col) => (
          <BoardColumn
            key={col.id}
            column={col}
            onAddCard={() => onAddCard(col.id)}
            onCardClick={(cardId) => onCardClick(col.id, cardId)}
            onRename={(title) => onRenameColumn(col.id, title)}
            onDelete={() => onDeleteColumn(col.id)}
          />
        ))}

        <button
          onClick={onAddColumn}
          className="flex h-12 w-72 shrink-0 items-center justify-center gap-2 rounded-xl border border-dashed border-line text-sm text-muted transition-colors hover:border-brand hover:text-brand"
        >
          <Plus className="size-4" /> Add list
        </button>
      </div>

      <DragOverlay>
        {active ? <KanbanCard card={active} overlay /> : null}
      </DragOverlay>
    </DndContext>
  );
}
