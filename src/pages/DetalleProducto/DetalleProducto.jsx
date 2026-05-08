import { useLocation, useNavigate, useParams } from "react-router"
import { useEffect, useState } from "react";
import { listarDetalleProducto } from "../../api/productos";
import { useCartContext } from "../../context/CartContext";
import { useAuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";
import './detalle-producto.css';

export const DetalleProducto = () => {

  const location = useLocation();
  const currentPathname = location.pathname;

  const navigate = useNavigate();

  const { fnAgregarProductoACarrito } = useCartContext();
  const { estaAutenticado } = useAuthContext();

  const params = useParams();
  const idProducto = params.id;

  const [producto, setProducto]       = useState(null);
  const [isLoading, setIsLoading]     = useState(true);
  const [isLoadingAdd, setIsLoadingAdd] = useState(false);
  const [errorApi, setErrorApi]       = useState(null);
  const [cantidad, setCantidad]       = useState(1);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!estaAutenticado) {
      navigate(`/login?callback=${currentPathname}`);
    } else {
      console.log('Datos producto: ', producto);
      console.log('Cantidad seleccionada: ', cantidad);

      if (cantidad > producto.stock) {
        toast.error("Error: la cantidad supera el stock disponible.", {
          position: "bottom-right"
        });
      } else {
        setIsLoadingAdd(true);
        try {
          await fnAgregarProductoACarrito(producto._id, parseInt(cantidad));
          toast.success("Producto agregado!", { position: "bottom-right" });
        } catch (error) {
          console.log('Error al agregar el producto: ', error);
        } finally {
          setIsLoadingAdd(false);
        }
      }
    }
  };

  useEffect(() => {
    async function fetchDetalle() {
      try {
        const response = await listarDetalleProducto(idProducto);
        setProducto(response.data);
        console.log(response.data);
      } catch (error) {
        console.log(error);
        console.log(error.response.data.message);
        setErrorApi(error.response.data.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchDetalle();
  }, []);

  return (
    <main className="detalle-main">
      <div className="detalle-container">

        {/* ── BREADCRUMB ─────────────────────────── */}
        <nav className="detalle-breadcrumb">
          <span onClick={() => navigate('/')} className="breadcrumb-link">Inicio</span>
          <i className="fas fa-chevron-right breadcrumb-sep"></i>
          <span onClick={() => navigate(-1)} className="breadcrumb-link">Productos</span>
          <i className="fas fa-chevron-right breadcrumb-sep"></i>
          <span className="breadcrumb-current">
            {producto ? producto.titulo : 'Detalle'}
          </span>
        </nav>

        {/* ── ERROR ──────────────────────────────── */}
        {errorApi && (
          <div className="detalle-error">
            <div className="detalle-error__icono">
              <i className="fas fa-triangle-exclamation"></i>
            </div>
            <div>
              <p className="detalle-error__titulo">No pudimos cargar el producto</p>
              <p className="detalle-error__msg">{errorApi}</p>
            </div>
            <button className="detalle-error__btn" onClick={() => navigate(-1)}>
              <i className="fas fa-arrow-left"></i> Volver
            </button>
          </div>
        )}

        {/* ── SKELETON ───────────────────────────── */}
        {isLoading && (
          <div className="detalle-skeleton">
            <div className="detalle-skeleton__img" />
            <div className="detalle-skeleton__info">
              <div className="sk-line sk-line--short" />
              <div className="sk-line sk-line--title" />
              <div className="sk-line" />
              <div className="sk-line sk-line--med" />
              <div className="sk-line sk-line--med" />
              <div className="sk-line sk-line--short" style={{ marginTop: '1rem' }} />
              <div className="sk-line sk-line--btn" />
            </div>
          </div>
        )}

        {/* ── CONTENIDO ──────────────────────────── */}
        {!isLoading && producto && (
          <div className="detalle-layout">

            {/* Columna imagen */}
            <div className="detalle-img-col">
              <div className="detalle-img-wrap">
                <img
                  src="https://placehold.co/400x300"
                  alt={producto.titulo}
                  className="detalle-img"
                />
                {producto.categoria && (
                  <span className="detalle-cat-badge">{producto.categoria}</span>
                )}
              </div>

              {/* Miniaturas placeholder */}
              <div className="detalle-thumbs">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className={`detalle-thumb ${i === 0 ? 'detalle-thumb--active' : ''}`}>
                    <img src="https://placehold.co/80x60" alt="" />
                  </div>
                ))}
              </div>
            </div>

            {/* Columna info */}
            <div className="detalle-info-col">

              <div className="detalle-info__top">
                {producto.categoria && (
                  <span className="detalle-eyebrow">{producto.categoria}</span>
                )}
                <h1 className="detalle-titulo">{producto.titulo}</h1>
              </div>

              <div className="detalle-precio-row">
                <span className="detalle-precio">
                  ${Number(producto.precio).toLocaleString('es-AR')}
                </span>
                <span className={`detalle-stock-badge ${producto.stock > 0 ? 'detalle-stock-badge--ok' : 'detalle-stock-badge--agotado'}`}>
                  {producto.stock > 0
                    ? <><i className="fas fa-circle-check"></i> En stock</>
                    : <><i className="fas fa-circle-xmark"></i> Agotado</>
                  }
                </span>
              </div>

              {producto.descripcion && (
                <p className="detalle-descripcion">{producto.descripcion}</p>
              )}

              <div className="detalle-divider" />

              {/* Ficha técnica rápida */}
              <div className="detalle-ficha">
                <div className="detalle-ficha__item">
                  <span className="detalle-ficha__label">Categoría</span>
                  <span className="detalle-ficha__val">{producto.categoria ?? '—'}</span>
                </div>
                <div className="detalle-ficha__item">
                  <span className="detalle-ficha__label">Disponibles</span>
                  <span className="detalle-ficha__val">{producto.stock} unidades</span>
                </div>
                <div className="detalle-ficha__item">
                  <span className="detalle-ficha__label">ID producto</span>
                  <span className="detalle-ficha__val detalle-ficha__val--mono">{producto._id}</span>
                </div>
              </div>

              <div className="detalle-divider" />

              {/* Formulario agregar al carrito */}
              <form onSubmit={handleSubmit} className="detalle-form">
                <div className="detalle-form__cantidad">
                  <label className="detalle-form__label">Cantidad</label>
                  <div className="cantidad-control">
                    <button
                      type="button"
                      className="cantidad-btn"
                      onClick={() => setCantidad(c => Math.max(1, c - 1))}
                      disabled={cantidad <= 1}
                    >
                      <i className="fas fa-minus"></i>
                    </button>
                    <input
                      type="number"
                      className="cantidad-input"
                      min={1}
                      max={producto.stock}
                      value={cantidad}
                      onChange={(e) => setCantidad(Number(e.target.value))}
                    />
                    <button
                      type="button"
                      className="cantidad-btn"
                      onClick={() => setCantidad(c => Math.min(producto.stock, c + 1))}
                      disabled={cantidad >= producto.stock}
                    >
                      <i className="fas fa-plus"></i>
                    </button>
                  </div>
                  <span className="detalle-form__stock-hint">
                    Máx. {producto.stock} unidades
                  </span>
                </div>

                <div className="detalle-form__acciones">
                  <button
                    type="submit"
                    className="btn-agregar"
                    disabled={isLoadingAdd || producto.stock === 0}
                  >
                    {isLoadingAdd ? (
                      <>
                        <span className="btn-spinner"></span>
                        Agregando...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-cart-plus"></i>
                        Agregar al carrito
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    className="btn-volver"
                    onClick={() => navigate(-1)}
                  >
                    <i className="fas fa-arrow-left"></i>
                  </button>
                </div>
              </form>

              {/* Trust pills */}
              <div className="detalle-trust">
                <div className="detalle-trust__item">
                  <i className="fas fa-truck"></i> Envío a todo el país
                </div>
                <div className="detalle-trust__item">
                  <i className="fas fa-rotate-left"></i> 30 días devolución
                </div>
                <div className="detalle-trust__item">
                  <i className="fas fa-shield-halved"></i> Garantía oficial
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </main>
  );
};