import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import type { Task } from "../types"
import { X } from "lucide-react"

type Props = {
  task: Task
  onDelete: (id: string) => void
}

export default function TaskCard({ task, onDelete }: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id })

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition: isDragging
      ? "transform 0.15s cubic-bezier(0.25, 1, 0.5, 1)"
      : transition,
    zIndex: isDragging ? 50 : 0,
    boxShadow: isDragging
      ? "0 10px 25px rgba(0,0,0,0.15)"
      : "0 2px 6px rgba(0,0,0,0.05)",
    opacity: isDragging ? 0.95 : 1,
    cursor: "grab",
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`task-card group relative rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 shadow-sm hover:shadow-md transition-all duration-200 ${
        isDragging ? "scale-[1.05]" : "scale-100"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <h3 className="font-medium text-slate-800 dark:text-slate-100">
            {task.title}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {new Date(task.createdAt).toLocaleDateString()}
          </p>
        </div>

        {/* Botão de remoção */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            onDelete(task.id)
          }}
          title="Remover tarefa"
          className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-lg p-1 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  )
}
