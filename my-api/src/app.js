import express from 'express'
import bodyParser from 'body-parser';
import cors from 'cors';

import sequelize from './src/config/database.js';
import equiposRouter from './src/routes/equipos.routes.js'

const app = express();
app.use(bodyParser.json());
app.use(cors());

// Antes de atender cualquier petición, me aseguro de que la tabla exista.
// Solo lo hago una vez (por eso uso la variable bdLista).
let bdLista = false;

    app.use(async (req, resp, next) => {
    if (!bdLista) {
        await sequelize.sync();
        bdLista = true;
        console.log('Base de datos sincronizada!');
    }
    next();
    });

    app.get('/', (req, resp) => {
    return resp.json({ message: "HEALTHY", code: 200 })
})

app.use('/equipos', equiposRouter);

export default app;