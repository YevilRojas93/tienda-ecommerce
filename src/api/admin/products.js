import { axiosInstance } from "../axios";

export async function peticionListarProductosAdmin() {
    const response = await axiosInstance.get('/panel/products');
    console.log(response);
    return response;
}
export async function peticionListarProductoAModificar(id) {
    const response = await axiosInstance.get(`/products/detail/${id}`);
    return response;
}

export async function peticionCrearProducto(nuevoProducto) {
    const response = await axiosInstance.post('/panel/product/new', nuevoProducto);
    console.log(response);
    return response;
}
export async function peticionModificarProducto(id, dataProducto) {
    const response = await axiosInstance.put(`/panel/product/${id}`, dataProducto);
    console.log(response);
    return response;
}



export async function peticionCambiarEstadoProducto(id) {
    const response = await axiosInstance.put(`/panel/product/state/${id}`);
    return response;
}

export async function peticionEliminarProducto(id) {
    const respose = await axiosInstance.delete(`/panel/product/${id}`)
    return respose
}
