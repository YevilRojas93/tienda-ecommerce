import { Link } from "react-router";
import { useCartContext } from "../../context/CartContext";
import { ItemCarrito } from "../ItemCarrito/ItemCarrito";
import { LuX, LuShoppingBag } from "react-icons/lu"; // Cambié LuOctagonX por LuX para un look más minimalista
import "./carritoAside.css";

export const CarritoAside = () => {
    const { isShowCarrito, fnOcultarAsideCarrito, carritoDetalle } = useCartContext();

    console.log(carritoDetalle);
    

    // Calcular total (asumiendo que tienes esta lógica o puedes pasarla al contexto)
    const totalCarrito = carritoDetalle.reduce((acc, prod) => acc + (prod.precio * prod.cantidad), 0);

    return (
        <>
            {/* Overlay para oscurecer el fondo */}
            <div
                className={`carrito-overlay ${isShowCarrito ? "show" : ""}`}
                onClick={fnOcultarAsideCarrito}
            ></div>

            <aside className={`aside-carrito ${isShowCarrito ? "show-aside-carrito" : ""}`}>
                {/* Header */}
                <div className="aside-header">
                    <div className="d-flex align-items-center gap-2">
                        <LuShoppingBag size={20} color="var(--brand-accent)" />
                        <h3 className="m-0">Tu Carrito</h3>
                    </div>
                    <button onClick={fnOcultarAsideCarrito} className="btn-cerrar-aside">
                        <LuX size={24} />
                    </button>
                </div>

                <div className="aside-body">
                    {carritoDetalle.length > 0 ? (
                        <div className="listado-carrito">
                            {carritoDetalle.map((producto) => (
                                <ItemCarrito
                                    key={producto.id}
                                    id={producto.id}
                                    precio={producto.precio}
                                    cantidad={producto.cantidad}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="carrito-vacio">
                            <LuShoppingBag size={48} className="mb-3 opacity-25" />
                            <p>Tu carrito está vacío</p>
                            <button onClick={fnOcultarAsideCarrito} className="btn-seguir-comprando">
                                Volver a la tienda
                            </button>
                        </div>
                    )}
                </div>

                {/* Footer Fijo */}
                {carritoDetalle.length > 0 && (
                    <div className="aside-footer">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <span className="text-white">Total estimado:</span>
                            <span className="total-precio">${totalCarrito.toLocaleString()}</span>
                        </div>
                        <Link
                            to="/carrito"
                            className="btn-confirmar-compra"
                            onClick={fnOcultarAsideCarrito}
                        >
                            Confirmar Compra
                        </Link>
                    </div>
                )}
            </aside>
        </>
    );
};