const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://task-management-api-bfxk.onrender.com";

// ─── FETCH ALL TASKS ─────────────────────────────────────
export async function fetchTasks() {
  const res = await fetch(`${API_URL}/tasks`);
  if (!res.ok) throw new Error("Failed to fetch tasks");
  return res.json();
}

// ─── CREATE TASK ─────────────────────────────────────────
export async function createTask(task: {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
}) {
  const res = await fetch(`${API_URL}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });
  if (!res.ok) throw new Error("Failed to create task");
  return res.json();
}

// ─── UPDATE TASK STATUS ──────────────────────────────────
export async function updateTaskStatus(id: string, status: string) {
  const res = await fetch(`${API_URL}/tasks/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error("Failed to update task");
  return res.json();
}

// ─── DELETE TASK ─────────────────────────────────────────
export async function deleteTask(id: string) {
  const res = await fetch(`${API_URL}/tasks/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete task");
  return res.json();
}