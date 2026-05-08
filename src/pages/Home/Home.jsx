import { Link, useNavigate } from 'react-router';
import { Footer } from '../../components/Footer/Footer';
import './home.css';
import { Contact } from './sections/Contact/Contact';
import { useProductContext } from '../../context/ProductContext';
import { useEffect } from 'react';

const CATEGORIAS = [
  { id: 1, nombre: 'Computación', value: "Computacion", icono: 'fa-laptop', cantidad: 185 },
  { id: 2, nombre: 'Smartphones', value: "Smartphones", icono: 'fa-mobile-screen', cantidad: 240 },
  { id: 3, nombre: 'Ofertas', value: "Ofertas", icono: 'fa-bolt', cantidad: 312 },
];

const product_config = [
  {
    discount: '25',
    badgeType: 'new',
    icono: 'fa-desktop',
  },
  {
    discount: '18',
    badgeType: 'discount',
    icono: 'fa-mobile-screen',
  }
  ,
  {
    discount: '38',
    badgeType: 'discount',
    icono: 'fa-camera',
  }
]

const TRUST_ITEMS = [
  { icono: 'fa-truck', texto: 'Envío gratis +$50k' },
  { icono: 'fa-rotate-left', texto: '30 días devolución' },
  { icono: 'fa-shield-halved', texto: 'Garantía oficial' },
  { icono: 'fa-lock', texto: 'Pago seguro' },
];

export const Home = () => {

  const { listarProductosPorCategoria, listadoPorCategoria } = useProductContext();
  const navigate = useNavigate();
  const handleContacto = (e) => {
    e.preventDefault();
    // lógica de envío
  };

  // SOLID -> Principios para mejorar el diseño y desarrollo de Software, aplicaciones.

  useEffect(() => {
    listarProductosPorCategoria("Ofertas");
  }, [])
  return (
    <main className="home-main">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="home-hero">
        <div className="hero-bg-grid">
          {[...Array(6)].map((_, i) => {
            return (
              <div key={i} className="hero-bg-cell">
                <i className={`fas ${['fa-laptop', 'fa-desktop', 'fa-mobile-screen', 'fa-camera', 'fa-headphones', 'fa-microchip'][i]}`}></i>
              </div>
            )
          })}
        </div>
        <div className="hero-overlay"></div>

        <div className="hero-inner">
          <div className="hero-content">
            <span className="hero-tag">
              <span className="hero-tag-dot"></span>
              Tecnología 2026
            </span>
            <h1 className="hero-title">
              Tecnología <em>premium</em><br />al mejor precio
            </h1>
            <p className="hero-sub">
              Los mejores gadgets, accesorios y dispositivos.
              Envíos a todo el país con garantía de satisfacción.
            </p>
            <div className="hero-btns">
              <Link to="/tienda" className="btn-hero-primary">
                <i className="fas fa-store"></i> Explorar tienda
              </Link>

            </div>
          </div>

          <div className="hero-stats">
            <div className="hero-stat-pill">
              <span className="hero-stat-num">84.2k</span>
              <span className="hero-stat-lbl">Ventas concretadas</span>
            </div>
            <div className="hero-stat-pill">
              <span className="hero-stat-num">1.240</span>
              <span className="hero-stat-lbl">Productos disponibles</span>
            </div>
            <div className="hero-stat-pill">
              <span className="hero-stat-num">8.9k+</span>
              <span className="hero-stat-lbl">Clientes contentos</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ────────────────────────────────────── */}
      <div className="trust-bar">
        {TRUST_ITEMS.map((item, i) => (
          <div key={i} className="trust-item">
            <div className="trust-icon">
              <i className={`fas ${item.icono}`}></i>
            </div>
            <span>{item.texto}</span>
          </div>
        ))}
      </div>

      {/* ── PRODUCTOS DESTACADOS ─────────────────────────── */}
      <section className="home-section home-products">
        <div className="section-header">
          <span className="section-eyebrow">Destacados</span>
          <h2 className="section-title">Ofertas del día</h2>
          <p className="section-sub">Selección curada de lo mejor en tecnología</p>
        </div>

        <div className="prod-grid">
          {listadoPorCategoria.length > 0 &&
            listadoPorCategoria.map((prod, idx) => {
              const descuento = prod.precio - (prod.precio * Number(product_config[idx].discount) / 100);
              return (
                <div onClick={() => navigate(`/producto/detalle/${prod._id}`)} key={prod._id} className="prod-card">
                  <div className="prod-img">
                    {product_config[idx].discount && (
                      <span className={`prod-badge prod-badge--${product_config[idx].badgeType}`}>
                        -{product_config[idx].discount}%
                      </span>
                    )}
                    <div className="prod-img-icon">
                      <i className={`fas ${product_config[idx].icono}`}></i>
                    </div>
                  </div>
                  <div className="prod-body">
                    <div className="prod-cat">{prod.categoria}</div>
                    <h3 className="prod-name">{prod.titulo}</h3>
                    <div className="prod-footer">
                      <div>
                        <div className="prod-price">${descuento.toFixed(2)}</div>
                        {prod.precio && (
                          <div className="prod-price-old">${(prod.precio)}</div>
                        )}
                      </div>
                      <button className="prod-btn" aria-label="Agregar al carrito">
                        <i className="fas fa-cart-plus"></i>
                      </button>
                    </div>
                  </div>
                </div>
              )
            }
            )}
        </div>
      </section>

      {/* ── CATEGORÍAS ───────────────────────────────────── */}
      <section className="home-section home-cats">
        <div className="section-header">
          <span className="section-eyebrow">Lo que ofrecemos</span>
          <h2 className="section-title">Explorá categorías</h2>
          <p className="section-sub">Encontrá exactamente lo que estás buscando</p>
        </div>

        <div className="cat-grid">
          {CATEGORIAS.map(cat => (
            <div onClick={() => navigate(`/tienda?categoria=${cat.value}`)} key={cat.id} className="cat-card">
              <div className="cat-icon">
                <i className={`fas ${cat.icono}`}></i>
              </div>
              <div className="cat-info">
                <h3 className="cat-name">{cat.nombre}</h3>
                <span className="cat-count">{cat.cantidad} productos</span>
              </div>
              <span className="cat-arrow">
                <i className="fas fa-chevron-right"></i>
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── CONTACTO ─────────────────────────────────────── */}
      <Contact />

    </main>
  );
};