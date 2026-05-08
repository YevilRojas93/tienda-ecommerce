import { Link } from 'react-router';
import './footer.css';

export const Footer = () => {
  return (
    <footer className='pie-footer'>
      <div className='pie-grid'>

        <div className='pie-brand'>
          <div className='pie-brand-name'>Nova<span>Shop</span></div>
          <p className='pie-brand-desc'>
            Tu tienda de confianza con los mejores productos
            y la mejor atención del mercado.
          </p>
          <div className='pie-socials'>
            <a href='#' className='pie-social-btn' aria-label='Facebook'>
              <i className='fab fa-facebook-f'></i>
            </a>
            <a href='#' className='pie-social-btn' aria-label='Instagram'>
              <i className='fab fa-instagram'></i>
            </a>
            <a href='#' className='pie-social-btn' aria-label='Twitter'>
              <i className='fab fa-x-twitter'></i>
            </a>
          </div>
        </div>

        <div className='pie-col'>
          <h4 className='pie-col-title'>Tienda</h4>
          <ul className='pie-links'>
            <li><Link to='/tienda' className='pie-link'>Novedades</Link></li>
            <li><Link to='/tienda' className='pie-link'>Más vendidos</Link></li>
            <li><Link to='/tienda' className='pie-link'>Ofertas</Link></li>
            <li><Link to='/tienda' className='pie-link'>Categorías</Link></li>
          </ul>
        </div>

        <div className='pie-col'>
          <h4 className='pie-col-title'>Empresa</h4>
          <ul className='pie-links'>
            <li><Link to='/' className='pie-link'>Sobre nosotros</Link></li>
            <li><Link to='/' className='pie-link'>Blog</Link></li>
            <li><Link to='/' className='pie-link'>Prensa</Link></li>
            <li><Link to='/contacto' className='pie-link'>Contacto</Link></li>
          </ul>
        </div>

        <div className='pie-col'>
          <h4 className='pie-col-title'>Ayuda</h4>
          <ul className='pie-links'>
            <li><Link to='/' className='pie-link'>Envíos</Link></li>
            <li><Link to='/' className='pie-link'>Devoluciones</Link></li>
            <li><Link to='/' className='pie-link'>Preguntas frecuentes</Link></li>
            <li><Link to='/' className='pie-link'>Términos y condiciones</Link></li>
          </ul>
        </div>

      </div>

      <div className='pie-bottom'>
        <span className='pie-copy'>© 2026 NovaShop. Todos los derechos reservados.</span>
        <span className='pie-copy'>Desarrollado por <a className='color-primary' href="https://github.com/">Yevil Rojas</a> </span>
      </div>
    </footer>
  );
};