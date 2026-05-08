import { axiosInstance } from "../axios";

export async function peticionListarVentasAdmin() {
    const response = await axiosInstance.get('panel/sales');
    return response
}