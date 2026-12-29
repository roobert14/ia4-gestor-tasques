import { useState } from 'react';
import { tasquesInicials } from './data/tasques';
import { ListaTareas } from './components/ListaTareas';
import { FormularioTarea } from './components/FormularioTarea';
import './App.css';

function App() {
  const [tasques, setTasques] = useState(tasquesInicials);
  const [tascaAEditar, setTascaAEditar] = useState(null);

  function guardarTasca(dades) {
    if (tascaAEditar) {
      setTasques((actuals) =>
        actuals.map((tasca) =>
          tasca.id === tascaAEditar.id
            ? {
                ...tasca,
                titol: dades.titol,
                descripcio: dades.descripcio,
                prioritat: dades.prioritat,
              }
            : tasca
        )
      );
      setTascaAEditar(null);
    } else {
      const novaTasca = {
        id: Date.now(),
        titol: dades.titol,
        descripcio: dades.descripcio,
        prioritat: dades.prioritat,
        completada: false,
      };
      setTasques((actuals) => [...actuals, novaTasca]);
    }
  }

  function seleccionarTascaPerEditar(tasca) {
    setTascaAEditar(tasca);
  }

  function cancelarEdicio() {
    setTascaAEditar(null);
  }

  function canviarEstatTasca(id) {
    setTasques((actuals) =>
      actuals.map((tasca) =>
        tasca.id === id ? { ...tasca, completada: !tasca.completada } : tasca
      )
    );
  }

  function eliminarTasca(id) {
    const tasca = tasques.find((t) => t.id === id);
    const confirmat = window.confirm(
      `Segur que vols eliminar la tasca "${tasca ? tasca.titol : ''}"?`
    );

    if (!confirmat) return;

    setTasques((actuals) => actuals.filter((t) => t.id !== id));

    if (tascaAEditar && tascaAEditar.id === id) {
      setTascaAEditar(null);
    }
  }

  const total = tasques.length;
  const completades = tasques.filter((t) => t.completada).length;
  const pendents = total - completades;

  return (
    <main className="app">
      <header>
        <h1>Gestor de tasques</h1>
        <p className="resum">
          Total: <strong>{total}</strong> | Pendents: <strong>{pendents}</strong> | Completades: <strong>{completades}</strong>
        </p>
      </header>

      <FormularioTarea
        onGuardar={guardarTasca}
        tascaAEditar={tascaAEditar}
        onCancelar={cancelarEdicio}
      />

      <ListaTareas
        tasques={tasques}
        onToggle={canviarEstatTasca}
        onDelete={eliminarTasca}
        onEdit={seleccionarTascaPerEditar}
      />
    </main>
  );
}

export default App;