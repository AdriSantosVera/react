import { useState } from "react";

export interface Column<T> {
  key: keyof T;
  header: string;
}

interface DataTableProps<T extends { id: string }> {
  data: T[];
  columns: Column<T>[];
}

export function DataTable<T extends { id: string }>({
  data,
  columns
}: DataTableProps<T>) {
  const [editingRowId, setEditingRowId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Partial<T>>({});

  function startEdit(row: T): void {
    setEditingRowId(row.id);
    setDraft(row);
  }

  function cancelEdit(): void {
    setEditingRowId(null);
    setDraft({});
  }

  function updateField<K extends keyof T>(key: K, value: string): void {
    setDraft((current) => ({
      ...current,
      [key]: value as T[K]
    }));
  }

  return (
    <div>
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={String(column.key)}>{column.header}</th>
            ))}
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => {
            const isEditing = editingRowId === row.id;

            return (
              <tr key={row.id}>
                {columns.map((column) => {
                  const value = isEditing
                    ? draft[column.key] ?? row[column.key]
                    : row[column.key];

                  return (
                    <td key={String(column.key)}>
                      {isEditing ? (
                        <input
                          value={String(value)}
                          onChange={(event) =>
                            updateField(column.key, event.target.value)
                          }
                        />
                      ) : (
                        String(value)
                      )}
                    </td>
                  );
                })}
                <td>
                  {isEditing ? (
                    <button onClick={cancelEdit}>Cancelar</button>
                  ) : (
                    <button onClick={() => startEdit(row)}>Editar</button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
