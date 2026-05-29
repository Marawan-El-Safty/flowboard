"use client";

import { useCallback, useEffect, useState } from "react";
import type { Board, Card, Column } from "@/lib/types";
import { SEED_BOARD } from "@/lib/seed";
import { uid } from "@/lib/utils";

const KEY = "flowboard.board.v1";

/**
 * Board state + persistence. Today it persists to localStorage; the data
 * shape mirrors `supabase/schema.sql`, so swapping in cloud sync is contained
 * to this hook (see lib/supabase.ts).
 */
export function useBoard() {
  const [board, setBoard] = useState<Board>(SEED_BOARD);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setBoard(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  const commit = useCallback((next: Board) => {
    setBoard(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }, []);

  // ── Card ops ───────────────────────────────────────────────
  const addCard = useCallback(
    (columnId: string, card: Omit<Card, "id">) =>
      commit(
        board.map((c) =>
          c.id === columnId
            ? { ...c, cards: [...c.cards, { ...card, id: uid() }] }
            : c,
        ),
      ),
    [board, commit],
  );

  const updateCard = useCallback(
    (cardId: string, patch: Partial<Card>) =>
      commit(
        board.map((c) => ({
          ...c,
          cards: c.cards.map((card) =>
            card.id === cardId ? { ...card, ...patch } : card,
          ),
        })),
      ),
    [board, commit],
  );

  const deleteCard = useCallback(
    (cardId: string) =>
      commit(
        board.map((c) => ({
          ...c,
          cards: c.cards.filter((card) => card.id !== cardId),
        })),
      ),
    [board, commit],
  );

  // ── Column ops ─────────────────────────────────────────────
  const addColumn = useCallback(
    (title: string) =>
      commit([...board, { id: uid(), title, cards: [] }]),
    [board, commit],
  );

  const renameColumn = useCallback(
    (columnId: string, title: string) =>
      commit(board.map((c) => (c.id === columnId ? { ...c, title } : c))),
    [board, commit],
  );

  const deleteColumn = useCallback(
    (columnId: string) => commit(board.filter((c) => c.id !== columnId)),
    [board, commit],
  );

  const resetBoard = useCallback(() => commit(SEED_BOARD), [commit]);

  return {
    board,
    ready,
    setBoard: commit,
    addCard,
    updateCard,
    deleteCard,
    addColumn,
    renameColumn,
    deleteColumn,
    resetBoard,
  };
}
