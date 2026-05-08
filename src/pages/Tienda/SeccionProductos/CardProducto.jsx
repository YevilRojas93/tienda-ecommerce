import { Link } from 'react-router';

export const CardProducto = ({ id, titulo, imagen, descripcion, precio, categoria }) => {
  return (
    <div className="card-producto">

      <div className="card-producto__img-wrap">
        <img
          className="card-producto__img"
          src={imagen}
          alt={titulo}
        />
        <span className="card-producto__precio">
          ${Number(precio).toLocaleString('es-AR')}
        </span>
        {categoria && (
          <span className="card-producto__categoria">{categoria}</span>
        )}
      </div>

      <div className="card-producto__body">
        <h3 className="card-producto__titulo">{titulo}</h3>

        <div className="card-producto__footer">
        
          <Link
            to={`/producto/detalle/${id}`}
            className="card-producto__btn-ver ms-auto"
            aria-label="Ver detalle"
          >
            <i className="fas fa-arrow-right"></i>
          </Link>
        </div>
      </div>

    </div>
  );
};