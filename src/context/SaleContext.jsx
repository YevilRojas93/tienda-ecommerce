import { createContext, use, useContext, useState } from "react";
import { peticionListarComprasCliente, peticionListarDetalleCompra, peticionRegistrarVenta } from "../api/sale";
import { peticionListarVentasAdmin } from "../api/admin/sale";


// 1º paso crear el contexto.
export const SaleContext = createContext();

// 2º A. Crear una función para consumir ese contexto.

export const useSaleContext = () => {
    const context = useContext(SaleContext);
    if (!context) {
        throw new Error("El SaleContext debe ser implementando a traves del SaleProvider.");
    }
    return context;
}

// 2º B. Crear la funcion proveedora del contexot.
// dentro de ella se definen los estados y funciones del contexto.

export const SaleProvider = ({ children }) => {
    const [isLoadingSale, setIsLoadingSale] = useState(false);
    const [errorApi, setErrorApi] = useState([]);
    const [ventaExitosa, setVentaExitosa] = useState(false);
    const [comprasCliente, setComprasCliente] = useState([])
    const [detalleCompra, setDetalleCompra] = useState(null);
    const [listadoVentas, setListadoVentas] = useState([])
    const [isLoadingDetalle, setIsLoadingDetalle] = useState(false);


    const registrarVenta = async (venta) => {
        //alert('venta procesada')
        setIsLoadingSale(true)
        console.log('Datos a procesar: ', venta);

        try {
            const response = await peticionRegistrarVenta(venta);
            setVentaExitosa(true);
        } catch (error) {
            console.log('Ha ocurrido un error al procesar la venta, ', error)
            setErrorApi(error.response.data)
        }
        finally {
            setIsLoadingSale(false);
        }
    }

    // Listar las compras del cliente LOGUEADO.
    const listarComprasCliente = async () => {
        try {
            const response = await peticionListarComprasCliente();
            setComprasCliente(response.data)
        } catch (error) {
            setErrorApi(error.response.data.message)
        }
    }

    const listarVentasAdmin = async () => {
        setIsLoadingSale(true);
        try {
            const response = await peticionListarVentasAdmin();
            setListadoVentas(response.data)
            console.log(response.data);
            
        } catch (error) {
            setErrorApi(error.response.data.message)
        }
        finally {
            setIsLoadingSale(false);
        }
    }

    const listarDetalleCompra = async (idCompra) => {
        setIsLoadingDetalle(true)
        try {
            const response = await peticionListarDetalleCompra(idCompra)
            setDetalleCompra(response.data);
        } catch (error) {
            console.log('Error al obtener detalle de compra: ', error);

        } finally {
            setIsLoadingDetalle(false)

        }
    }

    return (
        <SaleContext.Provider value={{
            registrarVenta,
            listarComprasCliente,
            setVentaExitosa,
            listarDetalleCompra,
            listarVentasAdmin,
            isLoadingDetalle,
            detalleCompra,
            comprasCliente,
            listadoVentas,
            isLoadingSale,
            errorApi,
            ventaExitosa
        }}>

            {children}
        </SaleContext.Provider>
    )
}