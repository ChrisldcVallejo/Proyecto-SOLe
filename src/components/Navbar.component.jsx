
import React from 'react';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light" style={{backgroundColor: 'var(--color-blanco-velado)'}}>
      <div className="container-fluid container"> {/* Usamos container de Bootstrap */}
        {/* Logo */}
        <a className="navbar-brand h4 mb-0" href="#" style={{color: 'var(--color-secundario)'}}>
            **Logo Proyecto**
        </a>
        
        {/* Botón Toggler para Responsive */}
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav" 
          aria-controls="navbarNav" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {/* Links */}
            {['Inicio', 'Sobre el Proyecto', 'Kits', 'Blog', 'Área Miembro'].map(link => (
                <li className="nav-item" key={link}>
                    <a className="nav-link" href="#">{link}</a>
                </li>
            ))}
          </ul>
          
          {/* Botón destacado "Comprar Kit" */}
          <button 
            className="btn" 
            style={{ 
              backgroundColor: 'var(--color-principal)', 
              color: 'var(--color-blanco-velado)',
              border: 'none'
            }}
          >
            Comprar Kit
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;