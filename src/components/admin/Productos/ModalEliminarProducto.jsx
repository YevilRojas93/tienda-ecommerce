import { useEffect } from "react";
import { useProductContext } from "../../../context/ProductContext";


export const ModalEliminarProducto = ({ isOpen, fnOnClose, prodEliminar }) => {

    const { errorApi, isLoadingEliminar, eliminarProducto, productoEliminado, reiniciarErrores } = useProductContext();

    // En base al ID que llega, hacer una función que ELIMINE el prod de la BD (a través de una petición a la API.)

    // antes de retorar la estructura que renderiza al modal analizo si isOpen es true o false.
    if (!isOpen) return null;


    useEffect(() => {
        if (productoEliminado == true) {
            fnOnClose()
        }
    }, [productoEliminado, fnOnClose])

    useEffect(() => {
        reiniciarErrores();
    }, [isOpen]) // Se ejecuta cada vez que se abre el modal.

    return (
        <>
            {/* Backdrop con Blur */}
            <div
                className="modal-backdrop fade show modal-admin-productos"
                style={{ backdropFilter: 'blur(3px)', backgroundColor: 'rgb(7, 18, 44)' }}
                onClick={fnOnClose}
            ></div>

            <div className="modal d-block fade show" tabIndex="-1">
                <div className="modal-dialog modal-lg modal-dialog-centered" style={{ maxWidth: "500px" }}>
                    <div className="modal-content custom-modal-content">

                        {/* Cabecera con Gradiente */}
                        <div className="modal-header modal-header-gradient border-0 bg-danger">
                            <div className="d-flex align-items-center">
                                <div className="bg-white bg-opacity-50 rounded-circle p-2 me-3">
                                    <i className="fas fa-trash text-white"></i>
                                </div>
                                <div>
                                    <h5 className="modal-title fw-bold mb-0 text-white">
                                        Eliminar Producto
                                    </h5>
                                    <small className="text-white opacity-75">Elimina tu producto de la Base de Datos</small>
                                </div>
                            </div>
                            <button type="button" className="btn-close btn-close-white text-white" onClick={fnOnClose}></button>
                        </div>

                        <div className="modal-body px-5 bg-white ">
                            <h6 className="">¿Estas seguro que deseas eliminar el producto?</h6>
                            {
                                prodEliminar &&
                                <>
                                    <h4>{prodEliminar.titulo}</h4>
                                    <p>{prodEliminar.descripcion}</p>
                                </>
                            }

                            {
                                errorApi &&
                                <div className="alert alert-danger d-flex" role="alert">
                                    <i className="fa-regular fa-circle-xmark text-danger me-2"></i>
                                    <p className="m-0" style={{ fontSize: "12px" }}>{errorApi}</p>

                                </div>
                            }

                        </div>

                        {/* Footer con Acciones */}
                        <div className="modal-footer border-0 p-4 bg-light border-top ">
                            <button type="button" className="btn btn-gradient bg-secondary fw-bold text-white me-auto px-4" onClick={fnOnClose}>
                                Descartar
                            </button>
                            <button onClick={() => { eliminarProducto(prodEliminar.id) }} className="btn btn-outline-danger shadow-lg">

                                {
                                    isLoadingEliminar
                                        ?
                                        <div className='text-center d-flex justify-content-center h-100vh align-items-center'>
                                            Cargando..
                                            <span class="ms-2 spinner-border spinner-border-sm text-white" aria-hidden="true"></span>
                                            <span class="visually-hidden" role="status">Loading...</span>
                                        </div>
                                        :
                                        <>
                                            <i className="fas fa-check-circle me-2"></i>
                                            Confirmar y Eliminar
                                        </>
                                }
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
};
