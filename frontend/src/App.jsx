import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import { ThemeContextProvider } from './context/ThemeContext';

// Importamos las páginas (Aún no existen, pero ya dejamos la estructura lista)
// IMPORTANTE: Crea estos archivos vacíos en 'src/pages/' para que no dé error al guardar
import RutinasPage from './pages/RutinasPage';
import RutinaForm from './pages/RutinaForm';
import RutinaDetail from './pages/RutinaDetail';

function App() {
  return (
    <ThemeContextProvider> {/* El contexto envuelve toda la app */}
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* Ruta Principal: Listado de Rutinas */}
          <Route path="/" element={<RutinasPage />} />
          
          {/* Ruta para Crear */}
          <Route path="/nueva-rutina" element={<RutinaForm />} />
          
          {/* Ruta para Editar (reutilizamos el form) */}
          <Route path="/editar-rutina/:id" element={<RutinaForm />} />
          
          {/* Ruta para Ver Detalle */}
          <Route path="/rutina/:id" element={<RutinaDetail />} />
        </Routes>
      </BrowserRouter>
    </ThemeContextProvider>
  );
}

export default App;