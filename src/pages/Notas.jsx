import { useLocalStorage } from "../useLocalStorage";

export default function Notas() {
  const [texto, setTexto] = useLocalStorage("nota", "");

  const limpiar = () => setTexto("");

  return (
    <div style={{ padding: "1rem" }}>
      <h1>Mis Notas Persistentes 📝</h1>
      <label htmlFor="nota">Escribe tu nota (se guarda automáticamente):</label>
      <br />
      <textarea
        id="nota"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Escribe aquí…"
        rows={10}
        cols={50}
      />
      <div style={{ marginTop: "0.5rem" }}>
        <span>Caracteres: {texto?.length || 0}</span>{" "}
        <button onClick={limpiar}>Limpiar</button>
      </div>
    </div>
  );
}
