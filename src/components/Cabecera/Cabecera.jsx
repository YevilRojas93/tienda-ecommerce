import { Link, NavLink } from 'react-router';
import './cabecera.css';
import { useAuthContext } from '../../context/AuthContext';
import { LuShoppingCart } from 'react-icons/lu';
import { useCartContext } from '../../context/CartContext';

export const Cabecera = () => {
  const { estaAutenticado, usuario, logout } = useAuthContext();
  const { fnMostrarAsideCarrito, cantidadItems } = useCartContext();

  return (
    <header className='cabecera-principal py-2'>
      <Link to="/">
        <img className='img-logo' src="/img/logo-2.png" alt="Logo" />
      </Link>

      <ul className='nav-list'>
        <li><NavLink to="/" className='nav-link'>Inicio</NavLink></li>
        <li><NavLink to="/tienda" className='nav-link'>Tienda</NavLink></li>
        <li><div className='nav-divider' /></li>

        {estaAutenticado ? (
          <li className='dropdown'>
            <a className='nav-link dropdown-toggle' role='button'
              data-bs-toggle='dropdown' aria-expanded='false'>
              {usuario.nombre}
            </a>
            <ul className='dropdown-menu'>
              <li><Link to='/mis-compras' className='nav-link'>Mis compras</Link></li>
              {usuario.rol === 'admin' &&
                <li><Link to='/admin' className='nav-link'>Administración</Link></li>
              }
              <li>
                <button onClick={logout} className='nav-link'>Salir</button>
              </li>
            </ul>
          </li>
        ) : (
          <>
            <li>
              <Link to='/registro' className='btn-auth-ghost'>Registrarse</Link>
            </li>
            <li>
              <Link to='/login' className='btn-auth-primary'>Iniciar sesión</Link>
            </li>
          </>
        )}

        <li>
          <button onClick={fnMostrarAsideCarrito} className='btn-carrito'>
            <LuShoppingCart />
            {cantidadItems > 0 && (
              <span className='badge-carrito'>{cantidadItems}</span>
            )}
          </button>
        </li>
      </ul>
    </header>
  );
};