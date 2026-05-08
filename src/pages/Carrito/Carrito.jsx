import { useEffect, useState } from 'react'
import { FilaCarrito } from '../../components/FilaCarrito/FilaCarrito'
import { useCartContext } from '../../context/CartContext'
import { Link, useNavigate } from 'react-router'
import { useSaleContext } from '../../context/SaleContext'
import { LuTrash2, LuShoppingBag, LuTruck, LuStore, LuChevronLeft } from "react-icons/lu";
import './carrito.css'

export const Carrito = () => {
    const { registrarVenta, setVentaExitosa, isLoadingSale, ventaExitosa, errorApi } = useSaleContext();
    const { fnVaciarCarrito, carritoDetalle, totalCarrito, tipoDeEnvio, fnCambarTipoDeEnvio, VALOR_ENVIO, totalFinal, carrito } = useCartContext()
    const [loadingVaciarCarrito, setLoadingVaciarCarrito] = useState(false);
    const navigate = useNavigate()

    const vaciarCarrito = async () => {
        setLoadingVaciarCarrito(true);
        await fnVaciarCarrito();
        setLoadingVaciarCarrito(false);
    }

    const handleRegistroVenta = async () => {
        await registrarVenta({ total: totalCarrito, detalle: carrito })
    }

    useEffect(() => {
        if (ventaExitosa) {
            fnVaciarCarrito();
            setVentaExitosa(false);
            navigate('/compra-exitosa');
        }
    }, [ventaExitosa])

    return (
        <section className="pagina-carrito py-5">
            <div className="container">
                <div className="cart-header d-flex justify-content-between align-items-end mb-4">
                    <div>
                        <Link to="/tienda" className="text-accent text-decoration-none small d-flex align-items-center gap-1 mb-2">
                            <LuChevronLeft /> Volver a la tienda
                        </Link>
                        <h2 className='m-0 display-6 fw-bold text-white'>Mi Carrito</h2>
                    </div>
                    {carritoDetalle.length > 0 && (
                        <button 
                            onClick={vaciarCarrito} 
                            className='btn-vaciar'
                            disabled={loadingVaciarCarrito}
                        >
                            {loadingVaciarCarrito ? 
                                <span className="spinner-border spinner-border-sm"></span> : 
                                <><LuTrash2 size={18} /> Vaciar carrito</>
                            }
                        </button>
                    )}
                </div>

                {errorApi && errorApi.length > 0 && (
                    <div className='alert-custom-error mb-4'>
                        {errorApi.map((error, i) => <p key={i} className="mb-0 small">{error.message}</p>)}
                    </div>
                )}

                {carritoDetalle.length > 0 ? (
                    <div className='row g-4'>
                        <div className="col-lg-8">
                            <div className="cart-items-container">
                                {/* Encabezados visuales para el listado */}
                                <div className="cart-labels d-none d-md-grid">
                                    <span>Producto</span>
                                    <span>Precio</span>
                                    <span>Cantidad</span>
                                    <span>Subtotal</span>
                                </div>
                                {carritoDetalle.map((producto) => (
                                    <FilaCarrito 
                                        key={producto.id} 
                                        id={producto.id} 
                                        precio={producto.precio} 
                                        titulo={producto.titulo}
                                        cantidad={producto.cantidad} 
                                    />
                                ))}
                            </div>
                        </div>

                        <div className='col-lg-4'>
                            <div className='resumen-card'>
                                <h4 className='resumen-title'>Resumen de compra</h4>
                                
                                <div className='envio-selector my-4'>
                                    <p className='small text-white mb-3'>Método de entrega</p>
                                    <div className="d-flex flex-column gap-2">
                                        <label className={`shipping-option ${tipoDeEnvio === 'sucursal' ? 'active' : ''}`}>
                                            <input type="radio" name='envio' onChange={() => fnCambarTipoDeEnvio("sucursal")} checked={tipoDeEnvio === "sucursal"} />
                                            <LuStore size={20} />
                                            <div className="ms-2">
                                                <span className="d-block lh-1">Retiro en local</span>
                                                <small className="text-success">Gratis</small>
                                            </div>
                                        </label>

                                        <label className={`shipping-option ${tipoDeEnvio === 'domicilio' ? 'active' : ''}`}>
                                            <input type="radio" name='envio' onChange={() => fnCambarTipoDeEnvio("domicilio")} checked={tipoDeEnvio === "domicilio"} />
                                            <LuTruck size={20} />
                                            <div className="ms-2">
                                                <span className="d-block lh-1">Envío a domicilio</span>
                                                <small className="text-white">+ ${VALOR_ENVIO}</small>
                                            </div>
                                        </label>
                                    </div>
                                </div>

                                <div className='totales-list'>
                                    <div className='d-flex justify-content-between mb-2'>
                                        <span>Subtotal</span>
                                        <span>${totalCarrito.toLocaleString()}</span>
                                    </div>
                                    <div className='d-flex justify-content-between mb-2'>
                                        <span>Envío</span>
                                        <span>{tipoDeEnvio === "sucursal" ? "Gratis" : `$${VALOR_ENVIO}`}</span>
                                    </div>
                                    <hr className="border-secondary opacity-25" />
                                    <div className='d-flex justify-content-between align-items-center mt-3'>
                                        <span className="fw-bold fs-5 text-white">Total</span>
                                        <span className='fw-bold fs-4 text-accent'>${totalFinal.toLocaleString()}</span>
                                    </div>
                                </div>

                                <button 
                                    onClick={handleRegistroVenta} 
                                    className='btn-checkout w-100 mt-4'
                                    disabled={isLoadingSale}
                                >
                                    {isLoadingSale ? 
                                        <span className="spinner-border spinner-border-sm"></span> : 
                                        "Finalizar Compra"
                                    }
                                </button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className='cart-empty-state text-center py-5'>
                        <LuShoppingBag size={80} className="mb-4 opacity-10" />
                        <h3 className="text-white">Tu carrito está vacío</h3>
                        <p className="text-white">¿Aún no has elegido nada para tu próxima aventura?</p>
                        <Link to="/tienda" className="btn-confirmar-compra px-5 d-inline-block mt-3">Ir a la Tienda</Link>
                    </div>
                )}
            </div>
        </section>
    )
}