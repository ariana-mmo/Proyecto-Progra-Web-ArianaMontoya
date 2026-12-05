import api from '../services/api.js'
import { createContext, useContext } from 'react';

const EquipoContext = createContext(null);

export const EquipoProvider = ({ children }) => {

    const findAll = async () => {
        return await api.get('/equipos');
    };

    const create = async (equipo) => {
        return await api.post('/equipos', equipo);
    };

    const update = async (equipo) => {
        return await api.put('/equipos', equipo);
    };

    const remove = async (id) => {
        return await api.delete(`/equipos/${id}`);
    };

    return (
        <EquipoContext.Provider value={{ findAll, create, update, remove }}>
        {children}
        </EquipoContext.Provider>
    );
};

export const useEquipo = () => useContext(EquipoContext);

export default EquipoContext;