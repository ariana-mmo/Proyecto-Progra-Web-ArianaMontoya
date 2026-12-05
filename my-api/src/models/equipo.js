
import sequelize from '../config/database.js'
import { DataTypes } from 'sequelize'

const Equipo = sequelize.define('equipo', {
    id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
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
    defaultValue: 'Disponible'
}
})

export default Equipo
