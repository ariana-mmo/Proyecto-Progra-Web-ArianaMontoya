import './EquipoTabla.css';

function EquipoTabla({ equipos, onEditar, onEliminar }) {

    if (equipos.length === 0)
        return <p className="vacio">Aún no hay equipos registrados.</p>;

    return (
        <table>
        <thead>
            <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Marca</th>
            <th>Categoría</th>
            <th>Descripción</th>
            <th>Estado</th>
            <th>Acciones</th>
            </tr>
        </thead>
        <tbody>
            {
            equipos.map(e => (
                <tr key={e.id}>
                <td>{e.id}</td>
                <td>{e.nombre}</td>
                <td>{e.marca}</td>
                <td>{e.categoria}</td>
                <td>{e.descripcion}</td>
                <td>{e.estado}</td>
                <td>
                    <button onClick={() => onEditar(e)}>Editar</button>
                    <button className="peligro" onClick={() => onEliminar(e.id)}>Eliminar</button>
                </td>
                </tr>
            ))
            }
        </tbody>
        </table>
);
}

export default EquipoTabla;