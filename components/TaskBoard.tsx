"use client";

import { useState, useEffect } from "react";
import { Task } from "@/types";
import StatusColumn from "./StatusColumn";
import TaskForm from "./TaskForm";
import { fetchTasks, createTask, updateTaskStatus, deleteTask } from "@/lib/api";

export default function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Runs once when page first loads
  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    try {
      setLoading(true);
      const data = await fetchTasks();
      // Database returns created_at but our Task type uses createdAt
      // so we rename the field here
      const mapped = data.map((t: any) => ({
        ...t,
        createdAt: t.created_at,
      }));
      setTasks(mapped);
    } catch (err) {
      setError("Could not connect to API. Is the server running?");
    } finally {
      setLoading(false);
    }
  }

  async function handleAddTask(newTask: Task) {
    try {
      await createTask(newTask);
      await loadTasks();
    } catch (err) {
      alert("Failed to create task. Check if API is running.");
    }
  }

  async function handleDelete(id: string) {
    try {
      // Update UI immediately without waiting for API
      setTasks(prev => prev.filter(task => task.id !== id));
      await deleteTask(id);
    } catch (err) {
      await loadTasks();
      alert("Failed to delete task.");
    }
  }

  async function handleStatusChange(id: string, newStatus: Task["status"]) {
    try {
      // Update UI immediately without waiting for API
      setTasks(prev =>
        prev.map(task => task.id === id ? { ...task, status: newStatus } : task)
      );
      await updateTaskStatus(id, newStatus);
    } catch (err) {
      await loadTasks();
      alert("Failed to update task.");
    }
  }

  const todoTasks       = tasks.filter(t => t.status === "todo");
  const inProgressTasks = tasks.filter(t => t.status === "in-progress");
  const doneTasks       = tasks.filter(t => t.status === "done");

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0d0d1a", color: "white", fontFamily: "system-ui, sans-serif" }}>

      {/* Glow blobs */}
      <div style={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", top: "-160px", left: "-160px", width: "380px", height: "380px", backgroundColor: "#4338ca30", borderRadius: "50%", filter: "blur(80px)" }} />
        <div style={{ position: "absolute", bottom: "-160px", right: "-160px", width: "380px", height: "380px", backgroundColor: "#7c3aed30", borderRadius: "50%", filter: "blur(80px)" }} />
      </div>

      {/* Content */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: "1100px", margin: "0 auto", padding: "40px 24px" }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "36px", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <h1 style={{ fontSize: "28px", fontWeight: 800, color: "#ffffff", letterSpacing: "-0.5px" }}>
              Task Board
            </h1>
            <p style={{ color: "#ffffff40", fontSize: "13px", marginTop: "4px" }}>
              {tasks.length} total tasks · {doneTasks.length} completed
            </p>
          </div>

          <button
            onClick={() => setShowForm(true)}
            style={{
              display: "flex", alignItems: "center", gap: "8px",
              backgroundColor: "#4f46e5", color: "white",
              border: "none", borderRadius: "12px",
              padding: "10px 20px", fontSize: "14px",
              fontWeight: 600, cursor: "pointer",
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#4338ca")}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#4f46e5")}
          >
            <span style={{ fontSize: "18px", lineHeight: 1 }}>+</span>
            New Task
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginBottom: "28px" }}>
          {[
            { label: "To Do",       count: todoTasks.length,       color: "#94a3b8" },
            { label: "In Progress", count: inProgressTasks.length, color: "#fbbf24" },
            { label: "Done",        count: doneTasks.length,        color: "#4ade80" },
          ].map(stat => (
            <div key={stat.label} style={{
              backgroundColor: "#ffffff05",
              border: "1px solid #ffffff10",
              borderRadius: "16px",
              padding: "16px",
              textAlign: "center",
            }}>
              <p style={{ fontSize: "26px", fontWeight: 800, color: stat.color }}>{stat.count}</p>
              <p style={{ fontSize: "11px", color: "#ffffff40", marginTop: "2px" }}>{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div style={{ textAlign: "center", color: "#ffffff40", padding: "60px 0", fontSize: "14px" }}>
            ⏳ Loading tasks...
          </div>
        )}

        {/* Error State */}
        {error && (
          <div style={{
            backgroundColor: "#dc262620", border: "1px solid #dc262640",
            borderRadius: "12px", padding: "16px", marginBottom: "24px",
            color: "#f87171", fontSize: "14px", textAlign: "center"
          }}>
            ⚠️ {error}
          </div>
        )}

        {/* Columns */}
        {!loading && !error && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
            <StatusColumn title="To Do"       status="todo"        tasks={todoTasks}       onDelete={handleDelete} onStatusChange={handleStatusChange} />
            <StatusColumn title="In Progress" status="in-progress" tasks={inProgressTasks} onDelete={handleDelete} onStatusChange={handleStatusChange} />
            <StatusColumn title="Done"        status="done"        tasks={doneTasks}        onDelete={handleDelete} onStatusChange={handleStatusChange} />
          </div>
        )}
      </div>

      {/* Modal */}
      {showForm && (
        <TaskForm onAddTask={handleAddTask} onClose={() => setShowForm(false)} />
      )}
    </div>
  );
}