import { useState } from 'react';
import { tasquesInicials } from './data/tasques';
import { ListaTareas } from './components/ListaTareas';
import './App.css';

function App() {
  const [tasques, setTasques] = useState(tasquesInicials);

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

      <ListaTareas
        tasques={tasques}
        onToggle={canviarEstatTasca}
        onDelete={eliminarTasca}
      />
    </main>
  );
}

export default App;