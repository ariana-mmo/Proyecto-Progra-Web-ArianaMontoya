import { useState, useEffect } from 'react';
import './App.css';

import { useEquipo } from './context/EquipoContext.jsx';
import EquipoForm from './components/EquipoForm/EquipoForm.jsx';
import EquipoTabla from './components/EquipoTabla/EquipoTabla.jsx';

function App() {

    const equiposApi = useEquipo();

    const [equipos, setEquipos] = useState([]);
    const [equipoEditar, setEquipoEditar] = useState(null);
    const [mensaje, setMensaje] = useState('');

    // Pide la lista de equipos a la API y la guarda en el estado
    const cargarEquipos = async () => {
        try {
        const lista = await equiposApi.findAll();
        setEquipos([...lista]);
        } catch (error) {
        setMensaje('Error al cargar: ' + error.message);
        }
    };

    // Se ejecuta una sola vez, cuando la página se abre
    useEffect(() => {
        cargarEquipos();
    }, []);

    const handleGuardar = async (equipo) => {
        try {
        if (equipo.id) {
            await equiposApi.update(equipo);
            setMensaje('Equipo actualizado.');
        } else {
            await equiposApi.create(equipo);
            setMensaje('Equipo agregado.');
        }
        setEquipoEditar(null);
        cargarEquipos();
        } catch (error) {
        setMensaje('Error: ' + error.message);
        }
    };

    const handleEliminar = async (id) => {
        if (!window.confirm('¿Seguro que deseas eliminar este equipo?'))
        return;

        try {
        await equiposApi.remove(id);
        setMensaje('Equipo eliminado.');
        cargarEquipos();
        } catch (error) {
        setMensaje('Error: ' + error.message);
        }
    };

    return (
        <div className="contenedor">
        <h1>Inventario de Equipos de Laboratorio</h1>

        {mensaje && <p className="mensaje">{mensaje}</p>}

        <EquipoForm
            equipoEditar={equipoEditar}
            onGuardar={handleGuardar}
            onCancelar={() => setEquipoEditar(null)}
        />

        <h2>Lista de equipos</h2>
        <EquipoTabla
            equipos={equipos}
            onEditar={setEquipoEditar}
            onEliminar={handleEliminar}
        />
        </div>
    );
}

export default App;