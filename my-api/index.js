import app from './app.js'

// Este archivo solo se usa cuando ejecuto la API en mi computadora.
// En Vercel no hace falta "escuchar" un puerto: Vercel usa directamente "app".
const PORT = process.env.PORT || 3005;

    if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log('API ejecutándose en el puerto ' + PORT);
    });
    }

export default app;