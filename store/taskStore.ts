import { Task, Status, Priority } from "@/types";

// This generates a unique ID for each task
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

// These are the sample tasks shown when the app first loads
const initialTasks: Task[] = [
  {
    id: generateId(),
    title: "Design the homepage",
    description: "Create wireframes and finalize color palette",
    status: "todo",
    priority: "high",
    createdAt: new Date().toISOString(),
  },
  {
    id: generateId(),
    title: "Set up database",
    description: "Install PostgreSQL and create initial schema",
    status: "in-progress",
    priority: "high",
    createdAt: new Date().toISOString(),
  },
  {
    id: generateId(),
    title: "Write unit tests",
    description: "Cover all utility functions with Jest",
    status: "done",
    priority: "medium",
    createdAt: new Date().toISOString(),
  },
];

export { initialTasks, generateId };