import { createContext, useContext, useEffect, useState } from "react";
import { peticionActualizarCarritoBackend, peticionListarCarrito, peticionListarDetalleCarritoBackend } from "../api/carrito";



// 1º paso crear el contexto.
export const CartContext = createContext();

// 2º A. Crear una función para consumir ese contexto.

export const useCartContext = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("El CartContext debe ser implementando a traves del CartProvider.");
    }
    return context;
}

// 2º B. Crear la funcion proveedora del contexot.
// dentro de ella se definen los estados y funciones del contexto.

export const CartProvider = ({ children }) => {

    /* Funciones y estados para manejar la UI del Aside Carrito */

    const [isShowCarrito, setIsShowCarrito] = useState(false)

    const fnMostrarAsideCarrito = () => {
        setIsShowCarrito(true)



    }
    const fnOcultarAsideCarrito = () => {
        setIsShowCarrito(false)
    }


    // Funciones para manejo especifico del listado carrito.


    const [carrito, setCarrito] = useState([]);
    // [{id,cantidad},...]
    const [carritoDetalle, setCarritoDetalle] = useState([]);
    const [isLoading, setIsLoading] = useState(false);



    const [tipoDeEnvio, setTipoDeEnvio] = useState(() => {
        const tipoDeEnvioLS = localStorage.getItem('tipoDeEnvioLS')
        return tipoDeEnvioLS ? tipoDeEnvioLS : 'sucursal'
    })
    const VALOR_ENVIO = 5000;

    function fnCambarTipoDeEnvio(tipo) {
        setTipoDeEnvio(tipo)
        // guardo el valor del estado en el LS.
        localStorage.setItem('tipoDeEnvioLS', tipo)
    }


    // función para vaciar carrito

    async function fnVaciarCarrito() {
        try {
            await peticionActualizarCarritoBackend([]);
            obtenerCarritoUsuario();
        } catch (error) {
            console.log('Ha ocurrido un error al intentar vaciar el carrito: ', error);
        }
    }

    // función para listar el carrito del backend:
    async function obtenerCarritoUsuario() {
        try {
            // 1º carrito: Detalle del carrito -> Página carrito
            const response = await peticionListarDetalleCarritoBackend();
            setCarritoDetalle(response.data);
            // 2º Carrito CRUDO, solo product(id) y cantidad -> Agregar prod al carrito.
            const responseCarrito = await peticionListarCarrito();
            setCarrito(responseCarrito.data);
            console.log('Carrito crudo: ', responseCarrito.data);


        } catch (error) {
            console.log('Error al intentar acceder al carrito: ', error)
        }
    }

    //Funcion para agregar Productos al Carrito

    async function fnAgregarProductoACarrito(id, cantidad) {
        const nuevoProd = { product: id, cantidad }
        const productoExistente = carrito.find((prod) => {
            return prod.product == id
        })


        if (productoExistente) {
            console.log('Prod existente: ', productoExistente);
            const nuevaCantidad = productoExistente.cantidad + cantidad

            const listadoModificado = carrito.map((prod) => {
                if (prod.product == id) {
                    return { ...prod, cantidad: nuevaCantidad }
                }
                return prod

            })
            setCarrito(listadoModificado)
            await peticionActualizarCarritoBackend(listadoModificado)
        }
        else {
            setCarrito([...carrito, nuevoProd])
            await peticionActualizarCarritoBackend([...carrito, nuevoProd])
        }

        obtenerCarritoUsuario();
    }


    const funcEliminarProducto = async (id) => {

        try {
            const nuevoListadoProducto = carrito.filter((producto) => {
                return producto.product != id

            })
            await peticionActualizarCarritoBackend(nuevoListadoProducto)
            await obtenerCarritoUsuario();
        } catch (error) {
            console.log('Ha ocurrido un error al intentar eliminar el producto..');
        }

    }

    const funcAumentarCantidad = async (id) => {

        const listadoActualizado = carrito.map((producto) => {
            if (producto.product == id) {
                return { ...producto, cantidad: producto.cantidad + 1 }
            }
            return producto
        })

        await peticionActualizarCarritoBackend(listadoActualizado)
        await obtenerCarritoUsuario(); // obtengo el carrito y el carrito detalle, del backend para renderizar los datos en la interfaz..

    }

    const funcDisminuirCantidad = async (id) => {

        const listadoActualizado = carrito.map((producto) => {
            if (producto.product == id) {
                return { ...producto, cantidad: producto.cantidad - 1 }
            }
            return producto
        })

        await peticionActualizarCarritoBackend(listadoActualizado)
        await obtenerCarritoUsuario(); // obtengo el carrito y el carrito detalle, del backend para renderizar los datos en la interfaz..
    }



    useEffect(() => {
        // localStorage.setItem('carritoLS', JSON.stringify(carrito))

    }, [])

    const totalCarrito = carritoDetalle.reduce((acumulador, producto) => {
        return acumulador + (producto.precio * producto.cantidad)
    }, 0);

    const totalFinal = totalCarrito + (tipoDeEnvio === 'domicilio' ? VALOR_ENVIO : 0)

    return (
        <CartContext.Provider
            value={
                {
                    fnAgregarProductoACarrito,
                    carrito,
                    carritoDetalle,
                    isShowCarrito,
                    fnMostrarAsideCarrito,
                    fnOcultarAsideCarrito,
                    funcEliminarProducto,
                    funcAumentarCantidad,
                    funcDisminuirCantidad,
                    fnCambarTipoDeEnvio,
                    obtenerCarritoUsuario,
                    fnVaciarCarrito,
                    isLoading,
                    tipoDeEnvio,
                    totalCarrito,
                    totalFinal,
                    VALOR_ENVIO


                }
            }
        >
            {children}
        </CartContext.Provider>
    )
}