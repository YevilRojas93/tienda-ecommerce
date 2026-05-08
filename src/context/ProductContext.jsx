import { createContext, useContext, useState } from "react";
import { peticionCambiarEstadoProducto, peticionCrearProducto, peticionEliminarProducto, peticionListarProductoAModificar, peticionListarProductosAdmin, peticionModificarProducto } from "../api/admin/products";
import { peticionListarProductosPorCategoria, peticionListarProductosTienda } from "../api/productos";

// 1º paso crear el contexto.
export const ProductContext = createContext();

// 2º A. Crear una función para consumir ese contexto.

export const useProductContext = () => {
    const context = useContext(ProductContext);
    if (!context) {
        throw new Error("El ProductContext debe ser implementando a traves del ProductProvider.");
    }
    return context;
}

// 2º B. Crear la funcion proveedora del contexot.
// dentro de ella se definen los estados y funciones del contexto.

export const ProductProvider = ({ children }) => {

    /* */
    const [isLoading, setIsLoading] = useState(false);
    const [isLoadingProdModificar, setIsLoadingProdModificar] = useState(true);
    const [isLoadingEstado, setIsLoadingEstado] = useState(false);
    const [isLoadingEliminar, setIsLoadingEliminar] = useState(false);
    const [errorApi, setErrorApi] = useState(null);
    const [listadoProductos, setListadoProductos] = useState([])
    const [listadoProductosTienda, setListadoProductosTienda] = useState([])
    const [listadoPorCategoria, setListadoPorCategoria] = useState([])
    const [productoModificar, setProductoModificar] = useState(null); // va a ser un objeto con todos los datos del prod a modificar.
    // Alertas
    const [productoCreado, setProductoCreado] = useState(false);
    const [productoModificado, setProductoModificado] = useState(false);
    const [productoEliminado, setProductoEliminado] = useState(false)


    async function listarProductosTienda() {
        setIsLoading(true)
        try {
            const response = await peticionListarProductosTienda();
            setListadoProductosTienda(response.data)
            console.log('PRODUCTOS DE LA API: ', response.data);

        } catch (error) {
            setErrorApi(error.response.data)
            console.log('Error al intentar listar los productos de la administración: ', error);

        } finally {
            setIsLoading(false)
        }
    }

    async function listarProductosPorCategoria(categoria) {
        setIsLoading(true)
        try {
            const response = await peticionListarProductosPorCategoria(categoria);
            console.log(response.data);
            
            setListadoPorCategoria(response.data)
        } catch (error) {
            setErrorApi(error.response.data)
            console.log('Error al intentar listar los productos de la administración: ', error);

        } finally {
            setIsLoading(false)
        }
    }

    async function cambiarEstadoProducto(id) {
        setIsLoadingEstado(true)
        try {
            const response = await peticionCambiarEstadoProducto(id)
            console.log(response.data);

            setListadoProductos((prevState) => {
                const listadoActualizado = prevState.map((prod) => {
                    if (prod._id === id) {
                        return {
                            ...prod, activo: response.data.activo
                        }
                    }
                    return prod
                })
                return listadoActualizado
            })


        } catch (error) {
            setErrorApi(error.response.data)
            console.log(error);
        }
        finally {
            setIsLoadingEstado(false)
        }
    }

    async function eliminarProducto(id) {

        setIsLoadingEliminar(true)
        try {
            const response = await peticionEliminarProducto(id)
            console.log(response);
            setProductoEliminado(true)
            setListadoProductos((prevState) => {
                const nuevoListadoProducto = prevState.filter((prod) => {
                    return prod._id != id
                })
                return nuevoListadoProducto

            })

            setTimeout(() => {
                setProductoEliminado(false)
            }, 500)


        } catch (error) {
            setErrorApi(error.response.data.message)
            console.log(error);
        }
        finally {
            setIsLoadingEliminar(false)

        }
    }


    async function listarProductoAModificar(id) {
        setIsLoadingProdModificar(true)
        try {
            const response = await peticionListarProductoAModificar(id);
            setProductoModificar(response.data);
        } catch (error) {
            setErrorApi(error.response.data.message)
            console.log("Error al intentar listar el producto a modificar: ", error.response);
        } finally {
            setIsLoadingProdModificar(false)
        }
    }

    async function listarProductosAdmin() {
        setIsLoading(true)
        try {
            const response = await peticionListarProductosAdmin();
            setListadoProductos(response.data)
            console.log('PRODUCTOS DE LA API: ', response.data);

        } catch (error) {
            setErrorApi(error.response.data)
            console.log('Error al intentar listar los productos de la administración: ', error);

        } finally {
            setIsLoading(false)
        }
    }

    async function crearProducto(dataProducto) {
        setIsLoading(true)
        try {
            const response = await peticionCrearProducto(dataProducto)
            console.log(response.data)
            const nuevoProducto = response.data
            // agregar el nuevo producto al listado de productos, más que nada para mostrarlo en la UI.
            setListadoProductos((prevState) => {
                return [...prevState, nuevoProducto]
            })
            setProductoCreado(true);
            setTimeout(() => {
                setProductoCreado(false);
            }, 100)
        } catch (error) {
            console.log('Error al intentar crear el nuevo producto: ', error);
            setErrorApi(error.response.data)
        } finally {
            setIsLoading(false)
        }
    }

    async function modificarProducto(id, dataProducto) {
        setIsLoading(true);
        try {
            const response = await peticionModificarProducto(id, dataProducto);
            console.log('Producto modificado: ', response.data);
            // actualizar el listado en el front.
            setListadoProductos((prevState) => {
                const listadoActualizado = prevState.map((prod) => {
                    if (prod._id === id) {
                        return response.data
                    }
                    return prod;
                })
                return listadoActualizado;
            })
            // setear el alert
            setProductoModificado(true);
            setTimeout(() => {
                setProductoModificado(false);
            }, 500)
        } catch (error) {
            console.log('Error al intentar modificar el nuevo producto: ', error);
            setErrorApi(error.response.data)
        } finally {
            setIsLoading(false)
        }
    }

    const reiniciarErrores = () => {
        setErrorApi(null)
    }

    return (
        <ProductContext.Provider
            value={
                {
                    isLoading,
                    isLoadingEstado,
                    isLoadingEliminar,
                    errorApi,
                    listadoProductos,
                    productoCreado,
                    productoModificado,
                    productoEliminado,
                    productoModificar,
                    isLoadingProdModificar,
                    listadoProductosTienda,
                    listadoPorCategoria,
                    listarProductosTienda,
                    listarProductosPorCategoria,
                    listarProductosAdmin,
                    crearProducto,
                    modificarProducto,
                    cambiarEstadoProducto,
                    eliminarProducto,
                    reiniciarErrores,
                    listarProductoAModificar
                }
            }
        >
            {children}
        </ProductContext.Provider>
    )

}