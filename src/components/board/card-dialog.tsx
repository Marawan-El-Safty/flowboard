"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Trash2, X } from "lucide-react";
import { PRIORITIES, type Card, type Priority } from "@/lib/types";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

export interface DialogState {
  columnId: string;
  card?: Card; // present = editing
}

export function CardDialog({
  state,
  onClose,
  onSave,
  onDelete,
}: {
  state: DialogState | null;
  onClose: () => void;
  onSave: (columnId: string, card: Omit<Card, "id">, id?: string) => void;
  onDelete?: (id: string) => void;
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("Medium");
  const [assignee, setAssignee] = useState("");
  const [due, setDue] = useState("");
  const [labels, setLabels] = useState("");

  useEffect(() => {
    if (state?.card) {
      const c = state.card;
      setTitle(c.title);
      setDescription(c.description ?? "");
      setPriority(c.priority);
      setAssignee(c.assignee ?? "");
      setDue(c.due ?? "");
      setLabels(c.labels.join(", "));
    } else {
      setTitle("");
      setDescription("");
      setPriority("Medium");
      setAssignee("");
      setDue("");
      setLabels("");
    }
  }, [state]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !state) return;
    onSave(
      state.columnId,
      {
        title: title.trim(),
        description: description.trim() || undefined,
        priority,
        assignee: assignee.trim() || undefined,
        due: due.trim() || undefined,
        labels: labels
          .split(",")
          .map((l) => l.trim())
          .filter(Boolean),
      },
      state.card?.id,
    );
    onClose();
  }

  return (
    <AnimatePresence>
      {state && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.18 }}
            className="relative w-full max-w-lg rounded-2xl border border-line bg-panel p-6 shadow-2xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                {state.card ? "Edit card" : "New card"}
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="grid size-8 place-items-center rounded-lg text-muted hover:text-fg"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="space-y-4">
              <Input label="Title" value={title} onChange={setTitle} autoFocus required />
              <div>
                <Label>Description</Label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full resize-none rounded-lg border border-line bg-bg px-3 py-2 text-sm outline-none focus:border-brand"
                />
              </div>

              <div>
                <Label>Priority</Label>
                <div className="flex flex-wrap gap-2">
                  {PRIORITIES.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPriority(p)}
                      className={cn(
                        "rounded-full px-3 py-1 text-xs font-medium transition-all",
                        priority === p
                          ? `prio-${p} ring-2 ring-current`
                          : "bg-elevated text-muted",
                      )}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Input label="Assignee" value={assignee} onChange={setAssignee} />
                <Input label="Due (e.g. Jun 8)" value={due} onChange={setDue} />
              </div>
              <Input
                label="Labels (comma separated)"
                value={labels}
                onChange={setLabels}
              />
            </div>

            <div className="mt-6 flex items-center justify-between">
              {state.card && onDelete ? (
                <Button
                  type="button"
                  variant="danger"
                  onClick={() => {
                    onDelete(state.card!.id);
                    onClose();
                  }}
                >
                  <Trash2 /> Delete
                </Button>
              ) : (
                <span />
              )}
              <div className="flex gap-2">
                <Button type="button" variant="outline" onClick={onClose}>
                  Cancel
                </Button>
                <Button type="submit">{state.card ? "Save" : "Add card"}</Button>
              </div>
            </div>
          </motion.form>
        </div>
      )}
    </AnimatePresence>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <span className="mb-1.5 block text-sm font-medium">{children}</span>;
}

function Input({
  label,
  value,
  onChange,
  ...props
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value">) {
  return (
    <label className="block">
      <Label>{label}</Label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-line bg-bg px-3 py-2 text-sm outline-none focus:border-brand"
        {...props}
      />
    </label>
  );
}
