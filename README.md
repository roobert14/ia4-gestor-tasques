# Gestor de tasques (IA4)

Aplicació de gestió de tasques desenvolupada amb **React** i **Vite**.

## E01 — Llistat i components de tasques

- Model de dades inicials (`src/data/tasques.js`) amb `id`, `titol`, `descripcio`, `prioritat` i `completada`.
- Components `ListaTareas` (amb `key={tasca.id}` i estat buit) i `Tarea`.
- Resum derivat directament de les dades (`Total`, `Pendents` i `Completades`) a `App.jsx`.

## Comprovacions manuals

- Visualització correcta de les 3 tasques inicials i del resum (`Total: 3 | Pendents: 2 | Completades: 1`) a `http://localhost:5173`.
- Sense errors a la consola del navegador ni a Vite.

## E02 — Accions i actualització de l’estat

- Estat gestionat amb `useState` a `App.jsx` i comunicació amb `Tarea` mitjançant els callbacks `onToggle(id)` i `onDelete(id)`.
- Actualitzacions funcionals i immutables amb `map` (completar/reobrir) i `filter` (eliminar), recalculant el resum directament durant el renderitzat.
- Botons amb `aria-label` descriptiu i confirmació amb `window.confirm` abans d’eliminar.

### Comprovacions manuals (E02)
- Completar i reobrir una tasca: l’estat i el resum (`Total`, `Pendents`, `Completades`) s’actualitzen correctament.
- Eliminar i cancel·lar a la confirmació: la tasca no s’elimina i les dades no canvien.
- Eliminar i confirmar: la tasca desapareix i el resum es recalcula.
- Navegació i activació dels botons amb teclat (`Tab` + `Enter`/`Espai`).