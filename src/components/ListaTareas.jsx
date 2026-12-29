import { Tarea } from './Tarea';

export function ListaTareas({ tasques, onToggle, onDelete, onEdit }) {
  if (tasques.length === 0) {
    return <p className="estat-buit">No hi ha tasques per mostrar.</p>;
  }

  return (
    <div className="llista-tasques" aria-label="Llistat de tasques">
      {tasques.map((tasca) => (
        <Tarea
          key={tasca.id}
          tasca={tasca}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}