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

## E03 — Formulari de tasca: alta i edició

- Component `FormularioTarea` controlat amb validació de `titol` i `descripcio` (obligatoris després de `trim()`) i comprovació de `prioritat` (`baixa`, `mitjana` o `alta`).
- Gestió de `onSubmit` amb `preventDefault`, conservant els valors en cas d’error i bloquejant el desament.
- Accessibilitat amb `label`, `aria-invalid` i `aria-describedby` associats als missatges d’error de cada camp.
- Reutilització del mateix formulari per a alta (generant un nou `id`) i edició (conservant l’`id` existent), amb opció de cancel·lar sense aplicar canvis i reinici de camps/errors en canviar de tasca.

### Comprovacions manuals (E03)
- Alta invàlida (camps buits o només amb espais): apareixen els errors i no es crea cap tasca.
- Alta vàlida: la tasca s’afegeix al llistat, s’actualitza el resum i el formulari es neteja.
- Edició i cancel·lació: els canvis es desen conservant l’`id`, i cancel·lar descarta la modificació.
- Canvi de tasca en edició: els camps i errors es reinicien amb les dades de la nova tasca.