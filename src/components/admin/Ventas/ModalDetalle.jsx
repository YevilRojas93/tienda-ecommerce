export const ModalDetalle = ({ detalle,total, isOpen, onClose }) => {
  if (!isOpen) return null; // si devuelve null, no es q muestra la tabla, sino que no se ABRE el modal



  return (
    <div className="modal-detalle modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.7)' }} tabIndex="-1">
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content border-0 shadow-lg">

          {/* Header del Modal */}
          <div className="modal-header bg-dark text-white">
            <h5 className="modal-title">
              <i className="fas fa-receipt me-2 text-info"></i>
              Detalle de Venta #12345
            </h5>
            <button onClick={onClose} type="button" className="btn-close btn-close-white"></button>
          </div>

          {/* Cuerpo del Modal */}
          <div className="modal-body p-4" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
            <div className="table-responsive">
              <table className="table align-middle">
                <thead className="table-light">
                  <tr>
                    <th scope="col" style={{ width: '100px' }}>Producto</th>
                    <th scope="col">Descripción</th>
                    <th scope="col" className="text-center">Cant.</th>
                    <th scope="col" className="text-end">Precio</th>
                    <th scope="col" className="text-end">Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Ejemplo de item de producto */}
                  {
                    detalle.length>0 &&
                    detalle.map((det) => {
                      return(<tr>
                        <td>
                          <img
                            src="https://via.placeholder.com/80"
                            alt="Portada"
                            className="img-thumbnail shadow-sm"
                          />
                        </td>
                        <td>
                          <h6 className="mb-0 text-primary">{det.product.titulo}</h6>
                          <small className="text-muted">{det.product.categoria}</small>
                        </td>
                        <td className="text-center">
                          <span className="badge rounded-pill bg-secondary">{det.cantidad}</span>
                        </td>
                        <td className="text-end">${det.product.precio}</td>
                        <td className="text-end fw-bold">{det.product.precio*det.cantidad}</td>
                      </tr>)
                     
                    })


                  }

                  {/* Puedes mapear tus productos aquí */}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer del Modal con Totales */}
          <div className="modal-footer bg-light border-top-0 d-flex justify-content-between">
            <div className="text-start">
              <p className="small text-muted mb-0">Fecha: 17/04/2026</p>
              <p className="small text-muted mb-0">Método: Tarjeta de Crédito</p>
            </div>
            <div className="text-end">
              <h4 className="text-dark mb-0">
                <span className="fs-6 fw-normal me-2 text-muted text-uppercase">Total:</span>
                {total}
              </h4>
            </div>
          </div>

          <div className="p-3 text-center">
            <button type="button" className="btn btn-outline-danger w-100" onClick={onClose}>
              Cerrar Detalle
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};