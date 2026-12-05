// Traduce operaciones de JavaScript en consultas SQL
import Sequelize from 'sequelize'
// Permite la comunicacion con PostreSQL
import pg from 'pg'

// Busca la direccion de la bd
const url = process.env.DATABASE_URL;

const sequelize = new Sequelize(url, {
  // que tipo de bd es 
  dialect: 'postgres',
  dialectModule: pg,
  // conexion cifrada
  dialectOptions: {
    ssl: { require: true, rejectUnauthorized: false }
  },
  pool: { max: 2 }
});

// otros archivos pueden hacer uso de la conexion
export default sequelize;
