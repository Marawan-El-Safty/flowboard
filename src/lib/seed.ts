import type { Board } from "./types";

/** Initial board shown on first load (before any local edits). */
export const SEED_BOARD: Board = [
  {
    id: "col-backlog",
    title: "Backlog",
    cards: [
      {
        id: "c1",
        title: "Research competitor pricing pages",
        description: "Collect 8–10 examples and note layout patterns.",
        priority: "Low",
        labels: ["Research"],
        assignee: "Maya Haddad",
        due: "Jun 12",
      },
      {
        id: "c2",
        title: "Draft onboarding email sequence",
        priority: "Medium",
        labels: ["Marketing"],
        assignee: "Liam Carter",
      },
    ],
  },
  {
    id: "col-todo",
    title: "To Do",
    cards: [
      {
        id: "c3",
        title: "Build the pricing page",
        description: "Three tiers, monthly/annual toggle, FAQ section.",
        priority: "High",
        labels: ["Frontend", "Design"],
        assignee: "Marawan Elsafty",
        due: "Jun 8",
      },
      {
        id: "c4",
        title: "Set up analytics events",
        priority: "Medium",
        labels: ["Data"],
        assignee: "Sofia Costa",
      },
    ],
  },
  {
    id: "col-doing",
    title: "In Progress",
    cards: [
      {
        id: "c5",
        title: "Implement authentication flow",
        description: "Email + OAuth, protected routes, session refresh.",
        priority: "Urgent",
        labels: ["Backend"],
        assignee: "Marawan Elsafty",
        due: "Jun 5",
      },
    ],
  },
  {
    id: "col-done",
    title: "Done",
    cards: [
      {
        id: "c6",
        title: "Design system & tokens",
        priority: "High",
        labels: ["Design"],
        assignee: "Maya Haddad",
      },
      {
        id: "c7",
        title: "Project scaffolding",
        priority: "Low",
        labels: ["Setup"],
        assignee: "Liam Carter",
      },
    ],
  },
];
