
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { EquipoProvider } from './context/EquipoContext.jsx';
import App from './App.jsx';
import './index.css';

const router = createBrowserRouter([
{
    path: '/',
    element: <App />
}
]);

createRoot(document.getElementById('root')).render(

    // ayuda a detectar posibles problemas durante el desarrollo 
    <StrictMode>
        <EquipoProvider>
            <RouterProvider router={router} />
        </EquipoProvider>
    </StrictMode>
);
