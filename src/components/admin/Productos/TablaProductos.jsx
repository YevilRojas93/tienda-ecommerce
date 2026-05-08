import React, { useEffect, useState } from 'react'
import { useProductContext } from '../../../context/ProductContext'
import { FilaProduto } from './FilaProduto'
import { ModalFormProductos } from './ModalFormProductos'
import { ModalEliminarProducto } from './ModalEliminarProducto'

export const TablaProductos = () => {
    const { isLoading, errorApi, listarProductosAdmin, listadoProductos } = useProductContext()
    useEffect(() => {
        listarProductosAdmin();
    }, [])

    const [isOpen, setIsOpen] = useState(false)// Modal para el formulario de crear/modificar producto

    const [isOpenEliminar, setIsOpenEliminar] = useState(false);

    // estado que contenga el id, el nombre, y la descripción del producto para compartir entre componentes 'hermanos' 
    const [prodEliminar, setProdEliminar] = useState(null)

    // estado para almacenar el ID del producto a modificar (lo necesitamos en el modal modificar).
    const [prodModificarId, setProdModificarId] = useState(null);

    const handleOnClickEliminar = (datosProdEliminar) => {
        // 1. abro el modal
        setIsOpenEliminar(true)
        // 2. Seteo/Asignar el estado prodEliminar -> con los datos del producto a eliminar
        setProdEliminar(datosProdEliminar)
        console.log("Datos del prod a eliminar: ", datosProdEliminar);
    }

    const handleOnClickModificar = (id) => {
        setIsOpen(true);
        setProdModificarId(id);
    }

    const handleOnClickNuevoProducto = () => {
        setIsOpen(true)
        setProdModificarId(null)
    }
    /*Traer todos los productos de la BD.*/
    return (
        <div className="card card-custom p-4">
            <div className="d-flex justify-content-between mb-3">
                <h5>Listado de productos</h5>
                <button onClick={() => { handleOnClickNuevoProducto() }} className="btn btn-primary btn-sm">
                    <i className="fas fa-plus"></i> Nuevo Producto
                </button>
            </div>

            {
                isLoading
                    ?
                    <div className='text-center pt-5 d-flex justify-content-center h-100vh align-items-center'>
                        <span class="spinner-border spinner-border text-primary" aria-hidden="true"></span>
                        <span class="visually-hidden" role="status">Loading...</span>
                    </div>
                    :

                    <div className="table-responsive">


                        <table className="table table-hover">
                            <thead>
                                <tr>
                                    <th>Imagen</th>
                                    <th>Título</th>
                                    <th>Precio</th>
                                    <th>Stock</th>
                                    <th>Activo</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>

                                {
                                    listadoProductos.map((prod) => {
                                        return <FilaProduto key={prod._id} id={prod._id} titulo={prod.titulo} descripcion={prod.descripcion} precio={prod.precio} stock={prod.stock} activo={prod.activo} handleOnClickEliminar={(data) => { handleOnClickEliminar(data) }}
                                            onClickModificar={(id) => { handleOnClickModificar(id) }}
                                        />
                                    })
                                }

                            </tbody>
                        </table>
                    </div>

            }

            <ModalFormProductos idModificar={prodModificarId} isOpen={isOpen} fnOnClose={() => { setIsOpen(false) }} isEdit={prodModificarId ? true : false} />
            <ModalEliminarProducto prodEliminar={prodEliminar} isOpen={isOpenEliminar} fnOnClose={() => { setIsOpenEliminar(false) }} />
        </div>
    )
}
