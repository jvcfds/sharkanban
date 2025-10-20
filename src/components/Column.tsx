import { useState } from "react"
import { useDroppable } from "@dnd-kit/core"
import type { Task, ColumnId } from "../types"
import TaskCard from "./TaskCard"

type Props = {
  id: ColumnId
  title: string
  tasks: Task[]
  onAddTask: (columnId: ColumnId, title: string) => void
  onDeleteTask: (taskId: string) => void
}

export default function Column({
  id,
  title,
  tasks,
  onAddTask,
  onDeleteTask,
}: Props) {
  const { setNodeRef, isOver } = useDroppable({ id })
  const [newTitle, setNewTitle] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim()) return
    onAddTask(id, newTitle.trim())
    setNewTitle("")
  }

  return (
    <div
      ref={setNodeRef}
      className={`min-w-[260px] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm shadow-sm transition-all duration-300 p-4 ${
        isOver ? "ring-2 ring-slate-400 dark:ring-slate-500" : ""
      }`}
    >
      <header className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
          {title}
        </h2>
        <span className="text-xs bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-full px-2 py-0.5">
          {tasks.length}
        </span>
      </header>

      {/* Campo de nova tarefa */}
      <form onSubmit={handleSubmit} className="flex gap-2 mb-3">
        <input
          type="text"
          placeholder="Nova tarefa..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm px-3 py-2 outline-none focus:ring-2 focus:ring-slate-300 dark:focus:ring-slate-600"
        />
        <button
          type="submit"
          className="px-3 py-2 rounded-xl bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900 text-sm font-medium shadow hover:opacity-90 transition"
        >
          Add
        </button>
      </form>

      <div className="flex flex-col gap-3 flex-1 min-h-[200px]">
        {tasks.map((t) => (
          <TaskCard key={t.id} task={t} onDelete={onDeleteTask} />
        ))}
      </div>
    </div>
  )
}
