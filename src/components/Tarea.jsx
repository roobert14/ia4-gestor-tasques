export function Tarea({ tasca, onToggle, onDelete, onEdit }) {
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
      <div className="accions">
        <button
          type="button"
          onClick={() => onToggle(tasca.id)}
          aria-label={
            tasca.completada
              ? `Reobrir tasca ${tasca.titol}`
              : `Completar tasca ${tasca.titol}`
          }
        >
          {tasca.completada ? 'Reobrir' : 'Completar'}
        </button>
        <button
          type="button"
          onClick={() => onEdit(tasca)}
          aria-label={`Editar tasca ${tasca.titol}`}
        >
          Editar
        </button>
        <button
          type="button"
          onClick={() => onDelete(tasca.id)}
          aria-label={`Eliminar tasca ${tasca.titol}`}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}