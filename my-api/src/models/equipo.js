
import sequelize from '../config/database.js'
import { DataTypes } from 'sequelize'

// mi tabla en sql (CONSTRUCTOR)
const Equipo = sequelize.define('equipo', {
    id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    // el id no se escribe, se atribuye
    autoIncrement: true
},
    nombre: {
    type: DataTypes.STRING,
    allowNull: false
},
    marca: {
    type: DataTypes.STRING,
    allowNull: false
},
    categoria: {
    type: DataTypes.STRING,
    allowNull: false
},
    descripcion: {
    type: DataTypes.STRING
},
    estado: {
    type: DataTypes.STRING,
    allowNull: false,
    // por defecto esta disponible
    defaultValue: 'Disponible'
}
})

export default Equipo
