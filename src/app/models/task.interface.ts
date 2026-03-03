// Exactamente los campos de Pydantic `TaskPublic` que envía la API
export interface Task {
  id: number;
  title: string;
  description: string | null;
  completed: boolean;
}

// Lo único que pide la API para el método POST (TaskCreate)
export interface TaskCreate {
  title: string;
  description?: string;
}

// Lo que pide la API para editar (TaskUpdate) PATCH
export interface TaskUpdate {
  title?: string;
  description?: string;
  completed?: boolean;
}
