import { useState, useEffect } from 'react';

export function FormularioTarea({ onGuardar, tascaAEditar, onCancelar }) {
  const [titol, setTitol] = useState('');
  const [descripcio, setDescripcio] = useState('');
  const [prioritat, setPrioritat] = useState('mitjana');
  const [errorTitol, setErrorTitol] = useState('');
  const [errorDescripcio, setErrorDescripcio] = useState('');
  const [errorPrioritat, setErrorPrioritat] = useState('');

  useEffect(() => {
    if (tascaAEditar) {
      setTitol(tascaAEditar.titol);
      setDescripcio(tascaAEditar.descripcio);
      setPrioritat(tascaAEditar.prioritat);
    } else {
      setTitol('');
      setDescripcio('');
      setPrioritat('mitjana');
    }
    setErrorTitol('');
    setErrorDescripcio('');
    setErrorPrioritat('');
  }, [tascaAEditar]);

  function enviarFormulari(event) {
    event.preventDefault();

    let hiHaError = false;

    if (titol.trim() === '') {
      setErrorTitol('El títol és obligatori.');
      hiHaError = true;
    } else {
      setErrorTitol('');
    }

    if (descripcio.trim() === '') {
      setErrorDescripcio('La descripció és obligatòria.');
      hiHaError = true;
    } else {
      setErrorDescripcio('');
    }

    if (prioritat !== 'baixa' && prioritat !== 'mitjana' && prioritat !== 'alta') {
      setErrorPrioritat('Selecciona una prioritat vàlida.');
      hiHaError = true;
    } else {
      setErrorPrioritat('');
    }

    if (hiHaError) {
      return;
    }

    onGuardar({
      titol: titol.trim(),
      descripcio: descripcio.trim(),
      prioritat: prioritat,
    });

    if (!tascaAEditar) {
      setTitol('');
      setDescripcio('');
      setPrioritat('mitjana');
    }
  }

  return (
    <form className="formulari-tasca" onSubmit={enviarFormulari} noValidate>
      <h2>{tascaAEditar ? 'Editar tasca' : 'Nova tasca'}</h2>

      <div className="camp">
        <label htmlFor="titol">Títol</label>
        <input
          id="titol"
          type="text"
          value={titol}
          onChange={(e) => setTitol(e.target.value)}
          aria-invalid={errorTitol !== ''}
          aria-describedby={errorTitol !== '' ? 'error-titol' : undefined}
        />
        {errorTitol !== '' && (
          <p id="error-titol" className="error">
            {errorTitol}
          </p>
        )}
      </div>

      <div className="camp">
        <label htmlFor="descripcio">Descripció</label>
        <textarea
          id="descripcio"
          value={descripcio}
          onChange={(e) => setDescripcio(e.target.value)}
          aria-invalid={errorDescripcio !== ''}
          aria-describedby={errorDescripcio !== '' ? 'error-descripcio' : undefined}
        />
        {errorDescripcio !== '' && (
          <p id="error-descripcio" className="error">
            {errorDescripcio}
          </p>
        )}
      </div>

      <div className="camp">
        <label htmlFor="prioritat">Prioritat</label>
        <select
          id="prioritat"
          value={prioritat}
          onChange={(e) => setPrioritat(e.target.value)}
          aria-invalid={errorPrioritat !== ''}
          aria-describedby={errorPrioritat !== '' ? 'error-prioritat' : undefined}
        >
          <option value="baixa">Baixa</option>
          <option value="mitjana">Mitjana</option>
          <option value="alta">Alta</option>
        </select>
        {errorPrioritat !== '' && (
          <p id="error-prioritat" className="error">
            {errorPrioritat}
          </p>
        )}
      </div>

      <div className="accions-formulari">
        <button type="submit">
          {tascaAEditar ? 'Desar canvis' : 'Afegir tasca'}
        </button>
        {tascaAEditar && (
          <button type="button" onClick={onCancelar}>
            Cancel·lar
          </button>
        )}
      </div>
    </form>
  );
}