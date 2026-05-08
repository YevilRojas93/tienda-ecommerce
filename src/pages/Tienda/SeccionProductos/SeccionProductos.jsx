import { useEffect } from 'react';
import { CardProducto } from './CardProducto';
import './seccion-productos.css';
import { useProductContext } from '../../../context/ProductContext';
import { useSearchParams } from 'react-router';

export const SeccionProductos = () => {

  const { listarProductosTienda, listarProductosPorCategoria, listadoProductosTienda, listadoPorCategoria, isLoading } = useProductContext();
  const [searchParams, setSearchParams] = useSearchParams();
  const categoria = searchParams.get('categoria')
  useEffect(() => {
    if (categoria) {
      listarProductosPorCategoria(categoria)
    } else {
      listarProductosTienda();
    }
  }, [categoria]);

  const listado = categoria ? listadoPorCategoria : listadoProductosTienda;

  return (
    <section className="seccion-productos">

      <div className="seccion-header">
        <div className="seccion-header__texto">
          <span className="section-eyebrow">Catálogo</span>
          <h2 className="section-title">Nuestros productos</h2>
          <p className="section-sub">Explorá toda nuestra selección de tecnología premium</p>
        </div>
        <div className="seccion-header__badge">
          {!isLoading && listado.length > 0 && (
            <span className="productos-count">
              {listado.length} productos
            </span>
          )}
        </div>
      </div>

      <div className="seccion-divider" />


      {isLoading ? (
        <div className="productos-estado">
          <div className="skeleton-grid">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="skeleton-card">
                <div className="skeleton-img" />
                <div className="skeleton-body">
                  <div className="skeleton-line skeleton-line--short" />
                  <div className="skeleton-line" />
                  <div className="skeleton-line skeleton-line--med" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : listado.length > 0 ?
        (
          <div className="contenedor-productos">
            {
              listado.map((prod) => (
                <CardProducto
                  key={prod._id}
                  id={prod._id}
                  titulo={prod.titulo}
                  descripcion={prod.descripcion}
                  precio={prod.precio}
                  categoria={prod.categoria}
                  imagen="https://placehold.co/300x200"
                />

              ))
            }
          </div>
        ) : (
          <div className="productos-vacio">
            <div className="productos-vacio__icono">
              <i className="fas fa-box-open"></i>
            </div>
            <p className="productos-vacio__texto">No se encontraron productos</p>
            <p className="productos-vacio__sub">Volvé a intentarlo más tarde</p>
          </div>
        )}


    </section >
  );
};