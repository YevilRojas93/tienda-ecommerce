import { LuOctagonX } from "react-icons/lu"
import { useCartContext } from "../../context/CartContext"


export const ItemCarrito = ({ precio, cantidad, id }) => {
    const { funcEliminarProducto } = useCartContext()
    return (
        <li className="item-carrito d-flex justify-content-between align-items-center text-white">
            <img src="https://placehold.co/35x35" alt="" />
            <span>${precio}</span>
            <span>{cantidad}</span>
            <span>${precio * cantidad}</span>
            <button onClick={() => funcEliminarProducto(id)} className="btn-quitar-prod"><LuOctagonX className="d-block" size={18} color="#fff" /></button>
        </li>
    )
}
