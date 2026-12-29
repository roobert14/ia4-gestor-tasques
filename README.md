# Gestor de tasques (IA4)

Aplicació de gestió de tasques desenvolupada amb **React** i **Vite**.

## E01 — Llistat i components de tasques

- Model de dades inicials (`src/data/tasques.js`) amb `id`, `titol`, `descripcio`, `prioritat` i `completada`.
- Components `ListaTareas` (amb `key={tasca.id}` i estat buit) i `Tarea`.
- Resum derivat directament de les dades (`Total`, `Pendents` i `Completades`) a `App.jsx`.

## Comprovacions manuals

- Visualització correcta de les 3 tasques inicials i del resum (`Total: 3 | Pendents: 2 | Completades: 1`) a `http://localhost:5173`.
- Sense errors a la consola del navegador ni a Vite.