

import React from 'react';
import Navbar from './components/Navbar.component';
import Footer from './components/Footer.component';

function App() {
  return (
    
    <>
      <Navbar /> 
      
      {/* Contenido Principal */}
      <main className="container my-5" style={{ 
              minHeight: '70vh', 
              backgroundColor: 'var(--color-fondo)', 
              boxShadow: '0 0 15px rgba(0,0,0,0.2)' 
            }}>
        <h1 className="display-4">¡Bienvenido a SOLe!</h1>
        <p>Estás a punto de descubrir la mejor página web para planificar tu ruta por el Camino de Santiago.</p>
        
        <div className="p-4 mt-4" style={{ backgroundColor: 'var(--color-principal)', color: 'white' }}>
            <h2 style={{color: 'white'}}>Galería de fotos</h2>
            <p>En esta sección encontrarás imágenes de la ruta que puedes usar para planificar tu viaje.</p>
        </div>
      </main>
      
      <Footer />
    </>
  );
}

export default App;