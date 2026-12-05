//  recepcionista 

//  Gestiona peticiones http con Nodejs
    // Node.js permite ejecutar javaScript fuera del navegador
import express from 'express'
import controller from '../controllers/equipos.controller.js'

const router = express.Router();

// endponints: combinaciones de metodos y rutas 
router.get('/', controller.findAll);
router.get('/:id', controller.findOne);
router.post('/', controller.create);
router.put('/', controller.update);
router.delete('/:id', controller.remove);

export default router;
