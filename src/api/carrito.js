import { axiosInstance } from "./axios";

// Petición para listar el carrito y su detalle (info del producto).
export async function peticionListarDetalleCarritoBackend() {
    const response = await axiosInstance.get('/carrito/detalle')
    return response;
}
// el carrito 'Crudo' solo ID y cantidad.
export async function peticionListarCarrito() {
    const response = await axiosInstance.get('/carrito')
    return response;
}

export async function peticionActualizarCarritoBackend(carrito) {
    console.log('carrito a backend ', carrito);

    const response = await axiosInstance.post('/carrito', { cart: carrito })
    console.log(response);

    return response;
}