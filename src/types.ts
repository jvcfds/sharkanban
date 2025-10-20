export type Task = {
  id: string
  title: string
  description?: string
  createdAt: number
}

export type ColumnId = "todo" | "doing" | "done"

export type BoardState = Record<ColumnId, Task[]>
