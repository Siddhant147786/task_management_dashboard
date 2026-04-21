import { Task } from "@/types";

interface TaskCardProps {
  task: Task;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Task["status"]) => void;
}

const priorityStyles = {
  low:    { wrapper: "background-color:#16a34a22; border:1px solid #16a34a44;", text: "#4ade80" },
  medium: { wrapper: "background-color:#d9770622; border:1px solid #d9770644;", text: "#fbbf24" },
  high:   { wrapper: "background-color:#dc262622; border:1px solid #dc262644;", text: "#f87171" },
};

const nextStatus: Record<Task["status"], Task["status"] | null> = {
  "todo": "in-progress",
  "in-progress": "done",
  "done": null,
};

const nextStatusLabel: Record<Task["status"], string | null> = {
  "todo": "▶ Start Task",
  "in-progress": "✓ Mark Done",
  "done": null,
};

export default function TaskCard({ task, onDelete, onStatusChange }: TaskCardProps) {
  const next = nextStatus[task.status];
  const pStyle = priorityStyles[task.priority];

  return (
    <div
      style={{
        backgroundColor: "#ffffff08",
        border: "1px solid #ffffff15",
        borderRadius: "16px",
        padding: "16px",
        marginBottom: "0px",
        transition: "all 0.2s",
        cursor: "default",
      }}
      onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#ffffff12")}
      onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#ffffff08")}
    >
      {/* Top Row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
        <span
          style={{
            ...Object.fromEntries(pStyle.wrapper.split(";").filter(Boolean).map(s => {
              const [k, v] = s.split(":");
              return [k.trim().replace(/-([a-z])/g, (_, l) => l.toUpperCase()), v.trim()];
            })),
            color: pStyle.text,
            fontSize: "10px",
            fontWeight: 700,
            padding: "3px 10px",
            borderRadius: "999px",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          {task.priority}
        </span>

        <button
          onClick={() => onDelete(task.id)}
          style={{
            background: "none",
            border: "none",
            color: "#ffffff40",
            cursor: "pointer",
            fontSize: "16px",
            lineHeight: 1,
            padding: "2px 6px",
            borderRadius: "6px",
            transition: "color 0.2s",
          }}
          onMouseEnter={e => (e.currentTarget.style.color = "#f87171")}
          onMouseLeave={e => (e.currentTarget.style.color = "#ffffff40")}
          title="Delete task"
        >
          ✕
        </button>
      </div>

      {/* Title */}
      <h3 style={{ color: "#ffffff", fontWeight: 600, fontSize: "14px", marginBottom: "6px" }}>
        {task.title}
      </h3>

      {/* Description */}
      <p style={{ color: "#ffffff60", fontSize: "12px", lineHeight: 1.6, marginBottom: "14px" }}>
        {task.description}
      </p>

      {/* Footer */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ color: "#ffffff30", fontSize: "11px" }}>
          {new Date(task.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
        </span>

        {next && (
          <button
            onClick={() => onStatusChange(task.id, next)}
            style={{
              background: "none",
              border: "none",
              color: "#818cf8",
              fontSize: "12px",
              fontWeight: 600,
              cursor: "pointer",
              transition: "color 0.2s",
            }}
            onMouseEnter={e => (e.currentTarget.style.color = "#a5b4fc")}
            onMouseLeave={e => (e.currentTarget.style.color = "#818cf8")}
          >
            {nextStatusLabel[task.status]}
          </button>
        )}
      </div>
    </div>
  );
}