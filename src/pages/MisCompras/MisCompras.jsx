import React, { useEffect, themeState } from 'react';
import { useSaleContext } from '../../context/SaleContext';
import { ModalDetalleCompra } from '../../components/ModalDetalleCompra/ModalDetalleCompra';
import { LuPackage, LuCalendar, LuDollarSign, LuEye, LuFileDown, LuHistory } from "react-icons/lu";
import { CgMoreVerticalAlt } from "react-icons/cg";

import './MisCompras.css';

const MisCompras = () => {
    const { listarComprasCliente, comprasCliente } = useSaleContext();
    const [showModal, setShowModal] = React.useState(false);
    const [idCompraSeleccionada, setIdCompraSeleccionada] = React.useState(null);

    const handleMostrarDetalle = (idCompra) => {
        setIdCompraSeleccionada(idCompra);
        setShowModal(true);
    }

    useEffect(() => {
        listarComprasCliente();
    }, []);

    return (
        <section className="seccion-mis-compras py-5">
            <div className="container">
                {/* Header de la sección */}
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-5 gap-3">
                    <div>
                        <div className="d-flex align-items-center gap-2 mb-1">
                            <LuHistory className="text-accent" size={24} />
                            <h2 className="h3 mb-0 text-white fw-bold">Historial de Compras</h2>
                        </div>
                        <p className="text-white mb-0">Gestiona y revisa el detalle de tus pedidos realizados.</p>
                    </div>
                    <button className="btn-exportar">
                        <LuFileDown size={18} /> Exportar Reporte
                    </button>
                </div>

                <div className="compras-wrapper">
                    {comprasCliente.length > 0 ? (
                        <div className="table-responsive">
                            <table className="table-custom">
                                <thead>
                                    <tr>
                                        <th>Pedido</th>
                                        <th>Fecha</th>
                                        <th>Total</th>
                                        <th>Estado</th>
                                        <th className="text-end">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {comprasCliente.map((compra) => {
                                        const fecha = new Date(compra.fecha_venta);
                                        const fechaFormateada = new Intl.DateTimeFormat('es-ES', {
                                            day: '2-digit', month: 'short', year: 'numeric'
                                        }).format(fecha);

                                        return (
                                            <tr key={compra._id}>
                                                <td>
                                                    <div className="d-flex align-items-center gap-3">
                                                        <div className="id-icon">
                                                            <LuPackage size={16} />
                                                        </div>
                                                        <div>
                                                            <span className="d-block fw-bold text-white">#{compra._id.toString().slice(-6).toUpperCase()}</span>
                                                            <small className="text-white text-uppercase" style={{fontSize: '10px'}}>ID Completo: {compra._id}</small>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>
                                                    <div className="d-flex align-items-center gap-2 text-white">
                                                        <LuCalendar size={14} />
                                                        {fechaFormateada}
                                                    </div>
                                                </td>
                                                <td>
                                                    <span className="fw-bold text-accent">
                                                        ${compra.total.toLocaleString('es-ES', { minimumFractionDigits: 2 })}
                                                    </span>
                                                </td>
                                                <td>
                                                    <span className="status-badge delivered">
                                                        <span className="dot"></span> Entregado
                                                    </span>
                                                </td>
                                                <td className="text-end">
                                                    <div className="dropdown">
                                                        <button className="btn-action" data-bs-toggle="dropdown">
                                                            <CgMoreVerticalAlt />
                                                        </button>
                                                        <ul className="dropdown-menu dropdown-menu-end custom-dropdown">
                                                            <li>
                                                                <button onClick={() => handleMostrarDetalle(compra._id)} className="dropdown-item">
                                                                    <LuEye size={16} /> Ver detalles
                                                                </button>
                                                            </li>
                                                            <li>
                                                                <button className="dropdown-item">
                                                                    <LuFileDown size={16} /> Descargar Factura
                                                                </button>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="empty-history text-center py-5">
                            <LuPackage size={60} className="text-white opacity-25 mb-3" />
                            <h4 className="text-white">Sin compras registradas</h4>
                            <p className="text-white">Cuando realices tu primer pedido, aparecerá en esta sección.</p>
                        </div>
                    )}
                </div>
            </div>

            {showModal && (
                <ModalDetalleCompra 
                    idCompra={idCompraSeleccionada} 
                    onCloseModal={() => setShowModal(false)} 
                />
            )}
        </section>
    );
};

export default MisCompras;