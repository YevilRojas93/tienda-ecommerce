import { axiosInstance } from "./axios";
/*
    Todas las peticiones relacionadas a las ventas/compras:

    - peticionRegistrarVenta: Recibe por parámetro la data correspondiente para registrar la venta, y procede a envíar la petición.
    - peticionListarComprasCliente: Ejecuta la petición, y recibe un listado con todos las compras que realizo el cliente.
*/

export async function peticionRegistrarVenta(dataVenta) {
    console.log('Se ejecuta la peticion.');

    const response = await axiosInstance.post('/sale', dataVenta)
    console.log('respuesta backend: ', response);

    return response;

}

export async function peticionListarComprasCliente() {
    const response = await axiosInstance.get('/sale/client');
    return response
}

export async function peticionListarDetalleCompra(idCompra) {
    const response = await axiosInstance.get(`/sale/detail/${idCompra}`)
    return response;
}

