"use client";

import { useState } from "react";
import { Task, Priority, Status } from "@/types";
import { generateId } from "@/store/taskStore";

interface TaskFormProps {
  onAddTask: (task: Task) => void;
  onClose: () => void;
}

export default function TaskForm({ onAddTask, onClose }: TaskFormProps) {
  const [title, setTitle]       = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [status, setStatus]     = useState<Status>("todo");

  function handleSubmit() {
    if (!title.trim()) return;
    onAddTask({
      id: generateId(),
      title: title.trim(),
      description: description.trim(),
      priority,
      status,
      createdAt: new Date().toISOString(),
    });
    onClose();
  }

  const priorityColors: Record<Priority, { active: string; text: string }> = {
    low:    { active: "#16a34a40", text: "#4ade80" },
    medium: { active: "#d9770640", text: "#fbbf24" },
    high:   { active: "#dc262640", text: "#f87171" },
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, backgroundColor: "#00000080",
        backdropFilter: "blur(6px)", zIndex: 50,
        display: "flex", alignItems: "center", justifyContent: "center", padding: "16px",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          backgroundColor: "#13131f",
          border: "1px solid #ffffff15",
          borderRadius: "24px",
          padding: "28px",
          width: "100%",
          maxWidth: "440px",
          boxShadow: "0 25px 60px #00000080",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
          <h2 style={{ color: "white", fontWeight: 700, fontSize: "20px" }}>New Task</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#ffffff40", fontSize: "22px", cursor: "pointer", lineHeight: 1 }}>✕</button>
        </div>

        {/* Title */}
        <div style={{ marginBottom: "16px" }}>
          <label style={{ color: "#ffffff50", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: "8px" }}>Title *</label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="What needs to be done?"
            style={{
              width: "100%", backgroundColor: "#ffffff08",
              border: "1px solid #ffffff12", borderRadius: "12px",
              padding: "12px 16px", color: "white", fontSize: "14px",
              outline: "none", boxSizing: "border-box",
            }}
          />
        </div>

        {/* Description */}
        <div style={{ marginBottom: "16px" }}>
          <label style={{ color: "#ffffff50", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: "8px" }}>Description</label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Add more details..."
            rows={3}
            style={{
              width: "100%", backgroundColor: "#ffffff08",
              border: "1px solid #ffffff12", borderRadius: "12px",
              padding: "12px 16px", color: "white", fontSize: "14px",
              outline: "none", resize: "none", boxSizing: "border-box",
            }}
          />
        </div>

        {/* Priority */}
        <div style={{ marginBottom: "16px" }}>
          <label style={{ color: "#ffffff50", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: "8px" }}>Priority</label>
          <div style={{ display: "flex", gap: "8px" }}>
            {(["low", "medium", "high"] as Priority[]).map(p => (
              <button
                key={p}
                onClick={() => setPriority(p)}
                style={{
                  flex: 1, padding: "8px", borderRadius: "10px", fontSize: "12px",
                  fontWeight: 600, textTransform: "uppercase", cursor: "pointer",
                  transition: "all 0.2s",
                  backgroundColor: priority === p ? priorityColors[p].active : "#ffffff08",
                  color: priority === p ? priorityColors[p].text : "#ffffff40",
                  border: priority === p ? `1px solid ${priorityColors[p].text}50` : "1px solid #ffffff10",
                }}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Status */}
        <div style={{ marginBottom: "24px" }}>
          <label style={{ color: "#ffffff50", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: "8px" }}>Initial Status</label>
          <div style={{ display: "flex", gap: "8px" }}>
            {(["todo", "in-progress", "done"] as Status[]).map(s => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                style={{
                  flex: 1, padding: "8px", borderRadius: "10px", fontSize: "11px",
                  fontWeight: 600, cursor: "pointer", transition: "all 0.2s",
                  backgroundColor: status === s ? "#4f46e540" : "#ffffff08",
                  color: status === s ? "#818cf8" : "#ffffff40",
                  border: status === s ? "1px solid #4f46e560" : "1px solid #ffffff10",
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={!title.trim()}
          style={{
            width: "100%", padding: "13px",
            backgroundColor: title.trim() ? "#4f46e5" : "#ffffff10",
            color: title.trim() ? "white" : "#ffffff30",
            border: "none", borderRadius: "12px",
            fontSize: "14px", fontWeight: 700,
            cursor: title.trim() ? "pointer" : "not-allowed",
            transition: "background-color 0.2s",
          }}
        >
          Create Task
        </button>
      </div>
    </div>
  );
}