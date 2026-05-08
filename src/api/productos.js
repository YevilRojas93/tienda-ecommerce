import { axiosInstance } from "./axios";

export async function peticionListarProductosTienda() {
    const response = await axiosInstance.get('/products');
    console.log(response);
    return response;
}

export async function listarDetalleProducto(id) {
    const response = await axiosInstance.get(`/products/detail/${id}`);
    return response;
}

export async function peticionListarProductosPorCategoria(categoria) {
    const response = await axiosInstance.get(`/products/category/${categoria}`);
    console.log(response);
    return response;
}