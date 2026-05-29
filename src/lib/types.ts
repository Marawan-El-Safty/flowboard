export type Priority = "Low" | "Medium" | "High" | "Urgent";
export const PRIORITIES: Priority[] = ["Low", "Medium", "High", "Urgent"];

export interface Card {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  labels: string[];
  assignee?: string;
  due?: string;
}

export interface Column {
  id: string;
  title: string;
  cards: Card[];
}

export type Board = Column[];
