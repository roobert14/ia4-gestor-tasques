import { Tarea } from './Tarea';

export function ListaTareas({ tasques }) {
  if (tasques.length === 0) {
    return <p className="estat-buit">No hi ha tasques per mostrar.</p>;
  }

  return (
    <section className="llista-tasques" aria-label="Llistat de tasques">
      {tasques.map((tasca) => (
        <Tarea key={tasca.id} tasca={tasca} />
      ))}
    </section>
  );
}