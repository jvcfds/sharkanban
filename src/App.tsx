import { useState, useEffect } from "react"
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
  DragOverlay,
} from "@dnd-kit/core"
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable"
import Column from "./components/Column"
import ThemeToggle from "./components/ThemeToggle"
import TaskCard from "./components/TaskCard"
import type { BoardState, ColumnId, Task } from "./types"

const STORAGE_KEY = "sharkanban:v9"

const initialBoard: BoardState = {
  todo: [
    { id: "1", title: "Planejar estrutura inicial", createdAt: Date.now() },
    { id: "2", title: "Criar componentes base", createdAt: Date.now() },
  ],
  doing: [
    { id: "3", title: "Implementar layout responsivo", createdAt: Date.now() },
  ],
  done: [
    { id: "4", title: "Configurar Tailwind v3", createdAt: Date.now() },
  ],
}

export default function App() {
  const [board, setBoard] = useState<BoardState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : initialBoard
  })
  const [activeTask, setActiveTask] = useState<Task | null>(null)
  const [originColumn, setOriginColumn] = useState<ColumnId | null>(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(board))
  }, [board])

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  function findColumnByTask(taskId: string): ColumnId | null {
    for (const col in board) {
      if (board[col as ColumnId].some((t) => t.id === taskId))
        return col as ColumnId
    }
    return null
  }

  function onDragStart(event: DragStartEvent) {
    const taskId = String(event.active.id)
    const col = findColumnByTask(taskId)
    if (col) {
      const task = board[col].find((t) => t.id === taskId)
      if (task) {
        setActiveTask(task)
        setOriginColumn(col)
      }
    }
  }

  function onDragEnd(event: DragEndEvent) {
    const { active, over } = event
    setActiveTask(null)
    setOriginColumn(null)
    if (!over) return

    const activeId = String(active.id)
    const overId = String(over.id)

    const originCol = findColumnByTask(activeId)

    const targetCol = (["todo", "doing", "done"] as ColumnId[]).includes(
      overId as ColumnId
    )
      ? (overId as ColumnId)
      : findColumnByTask(overId)

    if (!originCol || !targetCol) return

    if (originCol === targetCol) {
      setBoard((prev) => {
        const tasks = prev[originCol]
        const oldIndex = tasks.findIndex((t) => t.id === activeId)
        const newIndex = tasks.findIndex((t) => t.id === overId)
        if (newIndex === -1 || oldIndex === newIndex) return prev
        return {
          ...prev,
          [originCol]: arrayMove(tasks, oldIndex, newIndex),
        }
      })
    } else {
      setBoard((prev) => {
        const originTasks = [...prev[originCol]]
        const targetTasks = [...prev[targetCol]]
        const movingIndex = originTasks.findIndex((t) => t.id === activeId)
        if (movingIndex === -1) return prev
        const [moved] = originTasks.splice(movingIndex, 1)
        targetTasks.unshift(moved)
        return {
          ...prev,
          [originCol]: originTasks,
          [targetCol]: targetTasks,
        }
      })
    }
  }

  function addTask(columnId: ColumnId, title: string) {
    setBoard((prev) => ({
      ...prev,
      [columnId]: [
        {
          id: crypto.randomUUID(),
          title,
          createdAt: Date.now(),
        },
        ...prev[columnId],
      ],
    }))
  }

  function deleteTask(taskId: string) {
    setBoard((prev) => {
      const next = { ...prev }
      for (const colId in next) {
        next[colId as ColumnId] = next[colId as ColumnId].filter(
          (t) => t.id !== taskId
        )
      }
      return next
    })
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 dark:bg-slate-900 transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-10 backdrop-blur-sm bg-white/70 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 md:px-8 py-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
            SharKanban
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">
            Um Kanban minimalista, profissional e elegante.
          </p>
        </div>
        <ThemeToggle />
      </header>

      {/* Main Board */}
      <main
        className="
          flex-1
          mx-auto
          w-full
          max-w-[1800px]
          p-3 sm:p-4 md:p-6 lg:p-8
          grid
          gap-3 sm:gap-4 md:gap-6
          xs:grid-cols-1
          lg:grid-cols-2
          2xl:grid-cols-3
          4xl:grid-cols-4
        "
      >
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={onDragStart}
          onDragEnd={onDragEnd}
        >
          {(["todo", "doing", "done"] as ColumnId[]).map((colId) => (
            <SortableContext
              key={colId}
              items={board[colId].map((t) => t.id)}
              strategy={verticalListSortingStrategy}
            >
              <Column
                id={colId}
                title={
                  colId === "todo"
                    ? "To Do"
                    : colId === "doing"
                    ? "In Progress"
                    : "Done"
                }
                tasks={board[colId]}
                onAddTask={addTask}
                onDeleteTask={deleteTask}
              />
            </SortableContext>
          ))}

          {/* Overlay animado */}
          <DragOverlay
            style={{
              transition:
                "transform 0.25s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.15s ease",
            }}
          >
            {activeTask ? (
              <div className="transform-gpu translate-x-0 animate-[float_0.4s_ease-in-out_infinite_alternate]">
                <TaskCard task={activeTask} onDelete={() => {}} />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </main>

      {/* Footer */}
      <footer
        className="
          relative
          mt-10
          text-center
          text-xs
          text-slate-400
          dark:text-slate-600
          px-4
          py-4
          select-none
          animate-fadeIn
        "
      >
        <div className="inline-flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity duration-300">
          <span>© {new Date().getFullYear()} SharKanban</span>
          <span className="text-slate-400 dark:text-slate-500">—</span>
          <span className="font-medium text-slate-600 dark:text-slate-400 tracking-wide">
            criado por Victor 🦈
          </span>
        </div>
      </footer>
    </div>
  )
}
