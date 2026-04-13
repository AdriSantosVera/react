import "./App.css";
import { DataTable, type Column } from "./components/DataTable";
import { calcularDiferenciaDias } from "./utils/date-utils";

interface EstudianteUI {
  id: string;
  nombre: string;
  email: string;
  curso: number;
}

const estudiantes: EstudianteUI[] = [
  {
    id: "EST-001",
    nombre: "Ana Martinez",
    email: "ana@universidad.es",
    curso: 3
  },
  {
    id: "EST-002",
    nombre: "Luis Gomez",
    email: "luis@universidad.es",
    curso: 2
  }
];

const columnas: Column<EstudianteUI>[] = [
  { key: "nombre", header: "Nombre" },
  { key: "email", header: "Email" },
  { key: "curso", header: "Curso" }
];

function App() {
  const diferencia = calcularDiferenciaDias(
    new Date("2026-04-01"),
    new Date("2026-04-09")
  );

  return (
    <main>
      <h1>Modulo 3 - React con TypeScript</h1>
      <p>Diferencia entre fechas: {diferencia} dias</p>
      <DataTable data={estudiantes} columns={columnas} />
    </main>
  );
}

export default App;
