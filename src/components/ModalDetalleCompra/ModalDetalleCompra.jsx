import { useEffect, useState } from "react";
import "./modalDetalleCompra.css";
import { peticionListarDetalleCompra } from "../../api/sale";

export const ModalDetalleCompra = ({ onCloseModal, idCompra }) => {
    const [isLoading, setIsLoading] = useState(true)

    const [compraSeleccionada, setCompraSeleccionada] = useState(null)
    console.log('id de la compra: ', idCompra);
    useEffect(() => {
        async function listarDetalle() {
            setIsLoading(true)
            try {
                const response = await peticionListarDetalleCompra(idCompra)
                console.log('response: ', response.data);

                setCompraSeleccionada(response.data)

            } catch (error) {
                console.log('Hay ocurrido un error al intentar acceder al detalle de la compra.', error);
            } finally {
                setIsLoading(false)

            }
        }
        listarDetalle();
    }, [])
    // Calculamos el total general sumando los subtotales
    const totalCompra = compraSeleccionada?.reduce((acc, item) => acc + (item.product.precio * item.cantidad), 0);

    return (
        <div className="modal-overlay modal-detalle-compra" onClick={onCloseModal}>
            <div className="contenedor-modal" onClick={(e) => e.stopPropagation()}>
                <header className="modal-header">
                    <div>
                        <h2 className="modal-title">Detalle de la Compra</h2>
                        <p className="modal-subtitle">Revisa los artículos de tu pedido</p>
                    </div>
                    <button onClick={onCloseModal} className="close-modal">
                        <i className="fa-solid fa-xmark"></i>
                    </button>
                </header>

                <div className="modal-body">
                    {
                        !isLoading
                            ?
                            compraSeleccionada && compraSeleccionada.length > 0 ? (
                                <div className="table-responsive">
                                    <table className="table table-borderless align-middle">
                                        <thead className="text-muted small text-uppercase">
                                            <tr>
                                                <th>Producto</th>
                                                <th>Cantidad</th>
                                                <th className="text-end">Precio</th>
                                                <th className="text-end">Subtotal</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {compraSeleccionada.map((item, index) => (
                                                <tr key={index} className="border-bottom-custom">
                                                    <td>
                                                        <div className="d-flex align-items-center gap-3">
                                                            <img
                                                                src={item.product.imagen || "https://placehold.co/60x60"}
                                                                alt={item.product.titulo}
                                                                className="img-producto"
                                                            />
                                                            <span className="fw-medium">{item.product.titulo}</span>
                                                        </div>
                                                    </td>
                                                    <td className="text-center">
                                                        <span className="badge-cantidad">{item.cantidad}</span>
                                                    </td>
                                                    <td className="text-end">${item.product.precio.toLocaleString()}</td>
                                                    <td className="text-end fw-bold">${(item.product.precio * item.cantidad).toLocaleString()}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className="text-center py-5">
                                    <i className="fa-solid fa-box-open mb-3 display-4 text-muted"></i>
                                    <p>No hay productos para mostrar</p>
                                </div>
                            )
                            :
                            <div className='text-center d-flex justify-content-center align-items-center'>
                                <span class="spinner-border spinner-border-sm text-primary" aria-hidden="true"></span>
                                <span class="visually-hidden" role="status">Cargando...</span>
                            </div>

                    }

                </div>

                <footer className="modal-footer">
                    <div className="total-container">
                        <span className="total-label">Total Pagado:</span>
                        <span className="total-amount">${totalCompra?.toLocaleString()}</span>
                    </div>
                </footer>
            </div>
        </div>
    );
};