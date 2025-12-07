

import React from 'react';

const Footer = () => {
  // Estilo usando variables para Footer
  const footerStyle = {
    backgroundColor: 'var(--color-secundario)', 
    color: 'var(--color-blanco-velado)',
    padding: '30px 0',
    fontSize: '0.9rem'
  };

  return (
    <footer style={footerStyle}>
      <div className="container">
        <div className="row">
          {/* Links Legales */}
          <div className="col-md-6 mb-3">
            <h5 style={{color: 'white', fontFamily: 'var(--font-sans-serif)'}}>Información Legal</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-light text-decoration-none">Política de Privacidad</a></li>
              <li><a href="#" className="text-light text-decoration-none">Términos y Condiciones</a></li>
              <li><a href="#" className="text-light text-decoration-none">Aviso Legal</a></li>
            </ul>
          </div>
          
          {/* Redes Sociales */}
          <div className="col-md-6 mb-3">
            <h5 style={{color: 'white', fontFamily: 'var(--font-sans-serif)'}}>Síguenos</h5>
            <p>
              <a href="#" className="text-light me-3 text-decoration-none">Facebook</a>
              <a href="#" className="text-light me-3 text-decoration-none">Instagram</a>
              <a href="#" className="text-light text-decoration-none">Pinterest</a>
            </p>
          </div>
        </div>
        <div className="text-center pt-3 border-top" style={{borderColor: 'rgba(255, 255, 255, 0.2) !important'}}>
          © {new Date().getFullYear()} Proyecto.
        </div>
      </div>
    </footer>
  );
};

export default Footer;