import React, { useState } from 'react'
import { useCartContext } from '../../context/CartContext'
import { LuMinus, LuPlus, LuX } from 'react-icons/lu'

export const FilaCarrito = ({ id, precio, titulo, cantidad }) => {

    const { funcAumentarCantidad, funcDisminuirCantidad, funcEliminarProducto } = useCartContext()
    const [isLoadingDelete, setIsloadingDelete] = useState(false);
    const [isLoadingCantidad, setIsloadingCantidad] = useState(false);

    const handleDeleteProduct = async () => {
        setIsloadingDelete(true)
        await funcEliminarProducto(id)
        setIsloadingDelete(false)
    }
    const handleCantidadProduct = async (tipo, cantidadActual) => {
        setIsloadingCantidad(true)
        if (tipo === "aumentar") {
            await funcAumentarCantidad(id)
        } else {
            if (cantidadActual > 1) {
                // si la cantidad actual es mayor a 1, ahí puedo disminuir, caso contrario no hago nada.
                await funcDisminuirCantidad(id)
            }
        }
        setIsloadingCantidad(false)
    }
    return (
        <div className="fila-producto-custom">

            <div>
                <img src="https://placehold.co/50x50" alt="" />
                <p className='titulo-product'>{titulo}</p>
            </div>
            <div>${precio}</div>
            <div>
                {
                    isLoadingCantidad
                        ?
                        <div className='text-center d-flex justify-content-center align-items-center'>
                            <span class="spinner-border spinner-border-sm text-primary" aria-hidden="true"></span>
                            <span class="visually-hidden" role="status">Loading...</span>
                        </div>
                        :
                        <div className='contenedor-span-cantidad'>
                            <LuPlus onClick={() => { handleCantidadProduct("aumentar", cantidad) }} className='icono-cantidad' size={20} />
                            <span className='mx-3 span-cantidad'>
                                {cantidad}
                            </span>
                            <LuMinus onClick={() => { handleCantidadProduct("disminuir", cantidad) }} className='icono-cantidad' size={20} />
                        </div>
                }
            </div>
            <div>${precio * cantidad}</div>
            <div className='ps-3'>
                {
                    isLoadingDelete
                        ?
                        <div className='text-center d-flex justify-content-center align-items-center'>
                            <span class="spinner-border spinner-border-sm text-danger" aria-hidden="true"></span>
                            <span class="visually-hidden" role="status">Loading...</span>
                        </div>
                        :
                        <LuX onClick={() => { handleDeleteProduct() }} style={{ cursor: "pointer" }} color='red' fill={"#fff"} size={20} />
                }



            </div>
        </div>
    )
}
