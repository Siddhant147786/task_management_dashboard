import { Task } from "@/types";
import TaskCard from "./TaskCard";

interface StatusColumnProps {
  title: string;
  status: Task["status"];
  tasks: Task[];
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Task["status"]) => void;
}

const columnConfig: Record<Task["status"], { dot: string; badgeBg: string; badgeColor: string; topBorder: string; emoji: string }> = {
  "todo": {
    dot: "#94a3b8",
    badgeBg: "#94a3b820",
    badgeColor: "#94a3b8",
    topBorder: "#64748b",
    emoji: "📝",
  },
  "in-progress": {
    dot: "#fbbf24",
    badgeBg: "#fbbf2420",
    badgeColor: "#fbbf24",
    topBorder: "#f59e0b",
    emoji: "⚙️",
  },
  "done": {
    dot: "#4ade80",
    badgeBg: "#4ade8020",
    badgeColor: "#4ade80",
    topBorder: "#22c55e",
    emoji: "✅",
  },
};

export default function StatusColumn({ title, status, tasks, onDelete, onStatusChange }: StatusColumnProps) {
  const cfg = columnConfig[status];

  return (
    <div style={{
      backgroundColor: "#ffffff05",
      border: "1px solid #ffffff12",
      borderTop: `3px solid ${cfg.topBorder}`,
      borderRadius: "20px",
      padding: "20px",
      minHeight: "500px",
      display: "flex",
      flexDirection: "column",
    }}>

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{
            width: "8px", height: "8px", borderRadius: "50%",
            backgroundColor: cfg.dot, display: "inline-block",
          }} />
          <h2 style={{ color: "#ffffff", fontWeight: 600, fontSize: "14px" }}>{title}</h2>
        </div>

        <span style={{
          backgroundColor: cfg.badgeBg,
          color: cfg.badgeColor,
          fontSize: "11px",
          fontWeight: 700,
          padding: "3px 10px",
          borderRadius: "999px",
        }}>
          {tasks.length}
        </span>
      </div>

      {/* Divider */}
      <div style={{ borderBottom: "1px solid #ffffff08", marginBottom: "16px" }} />

      {/* Tasks */}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px", flex: 1 }}>
        {tasks.length === 0 ? (
          <div style={{
            flex: 1, display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            color: "#ffffff25", fontSize: "13px", textAlign: "center", padding: "40px 0",
          }}>
            <span style={{ fontSize: "28px", marginBottom: "8px" }}>{cfg.emoji}</span>
            <p>No tasks here yet</p>
          </div>
        ) : (
          tasks.map(task => (
            <TaskCard key={task.id} task={task} onDelete={onDelete} onStatusChange={onStatusChange} />
          ))
        )}
      </div>
    </div>
  );
}