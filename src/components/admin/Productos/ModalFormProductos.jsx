import { useForm } from "react-hook-form";
import { useProductContext } from "../../../context/ProductContext";
import { toast } from "react-toastify";
import { useEffect } from "react";

export const ModalFormProductos = ({ idModificar, isOpen, fnOnClose, isEdit = false }) => {
  if (!isOpen) return null;
  const { register, handleSubmit, formState: { errors }, reset } = useForm();


  const { isLoading, modificarProducto, crearProducto, productoCreado, productoModificado, productoModificar, listarProductoAModificar, isLoadingProdModificar } = useProductContext();

  // Función personalizada, en la cual llegan los datos del formulario, con esos datos puedo hacer lo que necesite.
  const onSubmitFunction = (data) => {
    console.log('Data Formulario: ', data);

    if (isEdit && idModificar) {
      // actualizar / modificar el producto
      modificarProducto(idModificar, data);
    } else {
      // creación de producto
      crearProducto(data);
    }

  }

  // useEffect implementado para desencadenar notificaciones
  useEffect(() => {
    if (productoCreado) {
      fnOnClose();
      toast.success("Producto Creado", {
        position: "bottom-right"
      });
      return
    }
    if (productoModificado) {
      fnOnClose();
      toast.success("Producto Modificado", {
        position: "bottom-right"
      });
      return
    }
  }, [productoCreado, productoModificado])

  // 1º desencadenar el proceso de listar el producto a modificar.
  useEffect(() => {
    if (idModificar) {
      // tengo que hacer la petición a la API, que me traiga el detalle de ese producto (a través de su ID)
      listarProductoAModificar(idModificar);
    }
  }, [idModificar])

  // 2º aca ya tendría los datos del producto a modificar, entonces, 
  useEffect(() => {
    if (productoModificar && idModificar) {
      // se pinta la info del producto a modificar dentro de los inputs del form..
      reset({
        titulo: productoModificar.titulo,
        categoria: productoModificar.categoria,
        precio: productoModificar.precio,
        stock: productoModificar.stock,
        portada: productoModificar.portada,
        descripcion: productoModificar.descripcion
      })
    } else {
      // se deja vacíos los campos del form.
      reset()
    }
  }, [productoModificar, idModificar, reset])
  return (
    <>
      {/* Backdrop con Blur */}
      <div
        className="modal-backdrop fade show modal-admin-productos"
        style={{ backdropFilter: 'blur(3px)', backgroundColor: 'rgb(7, 18, 44)' }}
        onClick={fnOnClose}
      ></div>

      <div className="modal d-block fade show" tabIndex="-1">
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content custom-modal-content">

            {/* Cabecera con Gradiente */}
            <div className={`modal-header modal-header-gradient border-0 ${isEdit ? 'bg-warning' : 'bg-primary'}`}>
              <div className="d-flex align-items-center">
                <div className="bg-white bg-opacity-25 rounded-circle p-2 me-3">
                  <i className={`fas ${isEdit ? 'fa-pen-to-square' : 'fa-rocket'} text-white`}></i>
                </div>
                <div>
                  <h5 className="modal-title fw-bold mb-0 text-white">
                    {isEdit ? 'Editar Producto' : 'Lanzar Nuevo Producto'}
                  </h5>
                  <small className="text-white-50">Completa la información para tu tienda</small>
                </div>
              </div>
              <button type="button" className="btn-close btn-close-white" onClick={fnOnClose}></button>
            </div>

            <div>

              {
                idModificar && isLoadingProdModificar ?
                  <div className='text-center d-flex justify-content-center h-100vh align-items-center' style={{ minHeight: "430px" }}>
                    Cargando..
                    <span class="ms-2 spinner-border spinner-border-sm text-black" aria-hidden="true"></span>
                    <span class="visually-hidden" role="status">Loading...</span>
                  </div>
                  :
                  <>
                    <div className="modal-body px-5 bg-white">
                      <form id="formProducto" onSubmit={handleSubmit(onSubmitFunction)}>
                        <div className="row g-4">
                          {/* Columna 2: Detalles */}

                          <div className="row g-3">
                            <div className="col-md-6">
                              <label className="form-label fw-bold small">Título</label>
                              <input
                                type="text"
                                className="form-control input-custom"
                                placeholder="Ej: Auriculares Wireless Pro"
                                {
                                ...register('titulo', {
                                  required: { value: true, message: "El título es requerido." },
                                  minLength: { value: 6, message: "El título debe contener al menos 6 carácteres." }
                                })
                                }
                              />

                              {
                                errors.titulo &&
                                <p className="text-danger">{errors.titulo.message}</p>
                              }

                            </div>

                            <div className="col-md-6">
                              <label className="form-label fw-bold small">Categoría</label>
                              <select className="form-select input-custom"
                                {
                                ...register('categoria', {
                                  required: { value: true, message: "Debe seleeccionar una categoría." },
                                })
                                }
                              >
                                <option value="">Seleccionar...</option>
                                <option value="Termos">Termos</option>
                                <option value="Ofertas">Ofertas</option>
                                <option value="Computacion">Computacion</option>
                                <option value="Smartphones">Smartphones</option>
                              </select>

                              {
                                errors.categoria &&
                                <p className="text-danger">{errors.categoria.message}</p>
                              }
                            </div>

                            <div className="col-md-6">
                              <label className="form-label fw-bold small">Precio (USD)</label>
                              <div className="input-group">
                                <span className="input-group-text bg-white border-end-0 text-muted">$</span>
                                <input type="number" className="form-control input-custom border-start-0" placeholder="0.00"
                                  {
                                  ...register('precio', {
                                    required: { value: true, message: "El precio es requerido." },
                                    min: { value: 0, message: "El precio debe ser mayor a 0" },
                                  })
                                  }
                                />

                              </div>
                              {
                                errors.precio &&
                                <p className="text-danger">{errors.precio.message}</p>
                              }
                            </div>

                            <div className="col-md-6">
                              <label className="form-label fw-bold small">Stock</label>
                              <input type="number" className="form-control input-custom" placeholder="Cant. unidades"
                                {
                                ...register('stock', {
                                  required: { value: true, message: "El stock es requerido." },
                                  min: { value: 0, message: "El stock debe ser mayor o igual a 0" },
                                })
                                } />
                              {
                                errors.stock &&
                                <p className="text-danger">{errors.stock.message}</p>
                              }
                            </div>
                            <div className="col-md-6">
                              <label className="form-label fw-bold small">URL img</label>
                              <input type="text" className="form-control input-custom" placeholder="monitor.png"
                                {
                                ...register('portada', {
                                  required: { value: true, message: "La portada es requerida." },
                                })
                                } />
                              {
                                errors.portada &&
                                <p className="text-danger">{errors.portada.message}</p>
                              }
                            </div>

                            <div className="col-6">
                              <label className="form-label fw-bold small">Descripción del producto</label>
                              <textarea className="form-control input-custom" rows="3" placeholder="Describe las ventajas de este producto..."
                                {
                                ...register('descripcion', {
                                  required: { value: true, message: "El precio es requerido." },
                                  minLength: { value: 6, message: "El título debe contener al menos 6 carácteres." }
                                })
                                }
                              ></textarea>
                              {
                                errors.descripcion &&
                                <p className="text-danger">{errors.descripcion.message}</p>
                              }
                            </div>

                          </div>


                        </div>
                      </form>

                    </div>

                    {/* Footer con Acciones */}
                    <div className="modal-footer border-0 p-4 bg-light border-top ">
                      <button type="button" className="btn btn-gradient bg-secondary fw-bold text-white me-auto px-4" onClick={fnOnClose}>
                        Descartar
                      </button>
                      <button form="formProducto" type="submit" className="btn btn-gradient bg-white shadow-lg">

                        {
                          isLoading
                            ?
                            <div className='text-center d-flex justify-content-center h-100vh align-items-center'>
                              Cargando..
                              <span class="ms-2 spinner-border spinner-border-sm text-black" aria-hidden="true"></span>
                              <span class="visually-hidden" role="status">Loading...</span>
                            </div>
                            :
                            <>
                              <i className="fas fa-check-circle me-2"></i>
                              {isEdit ? 'Actualizar Producto' : 'Confirmar y Guardar'}
                            </>
                        }
                      </button>
                    </div>
                  </>
              }



              {/* FIN FOOTER */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};