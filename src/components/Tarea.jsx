export function Tarea({ tasca }) {
  return (
    <div className={`tasca ${tasca.completada ? 'completada' : ''}`}>
      <header>
        <h3>{tasca.titol}</h3>
        <span className={`prioritat ${tasca.prioritat}`}>
          Prioritat: {tasca.prioritat}
        </span>
      </header>
      <p>{tasca.descripcio}</p>
      <p>
        <strong>Estat:</strong> {tasca.completada ? 'Completada' : 'Pendent'}
      </p>
    </div>
  );
}