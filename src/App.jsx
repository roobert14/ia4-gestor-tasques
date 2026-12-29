import { tasquesInicials } from './data/tasques';
import { ListaTareas } from './components/ListaTareas';
import './App.css';

function App() {
  const tasques = tasquesInicials;

  // Resum derivat directament de les dades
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

      <ListaTareas tasques={tasques} />
    </main>
  );
}

export default App;