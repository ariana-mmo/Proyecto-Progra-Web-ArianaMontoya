import './EquipoForm.css';

import { useState, useEffect } from 'react';

const vacio = { nombre: '', marca: '', categoria: '', descripcion: '', estado: 'Disponible' };

function EquipoForm({ equipoEditar, onGuardar, onCancelar }) {

    const [equipo, setEquipo] = useState(vacio);
    const [error, setError] = useState('');

    // Cuando elijo "Editar" en la tabla, lleno el formulario con ese equipo
    useEffect(() => {
        if (equipoEditar)
        setEquipo(equipoEditar);
        else
        setEquipo(vacio);
    }, [equipoEditar]);

    const handleChange = (e) => {
        setEquipo({ ...equipo, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!equipo.nombre || !equipo.marca || !equipo.categoria) {
        setError('Completa nombre, marca y categoría.');
        return;
        }

        setError('');
        onGuardar(equipo);
        setEquipo(vacio);
    };

    return (
        <form className="formulario" onSubmit={handleSubmit}>
        <h2>{equipoEditar ? 'Editar equipo' : 'Nuevo equipo'}</h2>

        <input name="nombre" placeholder="Nombre" value={equipo.nombre} onChange={handleChange} />
        <input name="marca" placeholder="Marca" value={equipo.marca} onChange={handleChange} />

        <select name="categoria" value={equipo.categoria} onChange={handleChange}>
            <option value="">-- Categoría --</option>
            <option>Osciloscopios</option>
            <option>Cámaras</option>
            <option>Kits de robótica</option>
            <option>Tabletas gráficas</option>
            <option>Instrumentos de medición</option>
        </select>

        <input name="descripcion" placeholder="Descripción" value={equipo.descripcion || ''} onChange={handleChange} />

        <select name="estado" value={equipo.estado} onChange={handleChange}>
            <option>Disponible</option>
            <option>Prestado</option>
            <option>En mantenimiento</option>
            <option>Dado de baja</option>
        </select>

        {error && <p className="error">{error}</p>}

        <div className="botones">
            <button type="submit">{equipoEditar ? 'Guardar cambios' : 'Agregar'}</button>
            {equipoEditar && <button type="button" className="secundario" onClick={onCancelar}>Cancelar</button>}
        </div>
        </form>
);
}

export default EquipoForm;