import { Link } from "react-router";
import { LuCheck, LuMail, LuArrowRight, LuShoppingBag } from "react-icons/lu";
import "./compraExitosa.css";

export const CompraExitosa = () => {
    // Aquí podrías recibir el ID de la transacción si lo guardas en un estado global
    const nroOrden = Math.floor(Math.random() * 900000) + 100000;

    return (
        <section className="success-page d-flex align-items-center justify-content-center py-5">
            <div className="container">
                <div className="success-card mx-auto">
                    <div className="success-icon-wrapper">
                        <LuCheck className="icon-check" />
                    </div>
                    
                    <h2 className="success-title">¡Pedido Confirmado!</h2>
                    <p className="order-number">Orden #ORD-{nroOrden}</p>
                    
                    <div className="success-divider"></div>
                    
                    <div className="success-body">
                        <p className="success-text">
                            Tu compra ha sido procesada con éxito. Ya estamos preparando todo para que lo recibas cuanto antes.
                        </p>
                        
                        <div className="email-info-box">
                            <LuMail size={20} className="text-accent" />
                            <span>
                                Hemos enviado los detalles y el seguimiento a tu <strong>correo electrónico</strong>.
                            </span>
                        </div>
                    </div>

                    <div className="success-actions d-flex flex-column gap-3 mt-4">
                        <Link to="/tienda" className="btn-success-primary">
                            Seguir comprando <LuShoppingBag size={18} />
                        </Link>
                        
                        <Link to="/" className="btn-success-secondary">
                            Volver al Inicio <LuArrowRight size={18} />
                        </Link>
                    </div>
                    
                    <p className="text-muted mt-4 small">
                        ¿Tienes dudas? <Link to="/soporte" className="text-accent text-decoration-none">Contacta con soporte</Link>
                    </p>
                </div>
            </div>
        </section>
    );
};