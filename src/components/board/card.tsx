"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Calendar } from "lucide-react";
import type { Card } from "@/lib/types";
import { cn, initials } from "@/lib/utils";

export function KanbanCard({
  card,
  onClick,
  overlay = false,
}: {
  card: Card;
  onClick?: () => void;
  overlay?: boolean;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: card.id, data: { type: "card", card } });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      {...attributes}
      {...listeners}
      onClick={onClick}
      className={cn(
        "group cursor-grab rounded-xl border border-line bg-elevated p-3 shadow-sm transition-shadow active:cursor-grabbing hover:shadow-md",
        isDragging && "opacity-40",
        overlay && "rotate-3 cursor-grabbing shadow-2xl",
      )}
    >
      {card.labels.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-1.5">
          {card.labels.map((l) => (
            <span
              key={l}
              className="rounded-full bg-brand/12 px-2 py-0.5 text-[11px] font-medium text-brand"
            >
              {l}
            </span>
          ))}
        </div>
      )}

      <p className="text-sm font-medium leading-snug">{card.title}</p>
      {card.description && (
        <p className="mt-1 line-clamp-2 text-xs text-muted">{card.description}</p>
      )}

      <div className="mt-3 flex items-center justify-between">
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-[11px] font-medium",
            `prio-${card.priority}`,
          )}
        >
          {card.priority}
        </span>
        <div className="flex items-center gap-2">
          {card.due && (
            <span className="flex items-center gap-1 text-[11px] text-muted">
              <Calendar className="size-3" />
              {card.due}
            </span>
          )}
          {card.assignee && (
            <span
              title={card.assignee}
              className="grid size-6 place-items-center rounded-full bg-brand/15 text-[10px] font-semibold text-brand"
            >
              {initials(card.assignee)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
