import { axiosInstance } from "./axios";

export async function peticionRegistrarUsuario(dataUsuario) {
    // el método post de axios, puede recibir dos parámetros, 1º el endpoint,y 2º la información que se va a enviar a través del body de la petición.
    const response = await axiosInstance.post('/registro', dataUsuario);
    return response;
}


export async function peticionLoginUsuario(credenciales) {
    // el método post de axios, puede recibir dos parámetros, 1º el endpoint,y 2º la información que se va a enviar a través del body de la petición.
    const response = await axiosInstance.post('/login', credenciales);
    return response;
}

export async function peticionVerificarTokenUsuario(token) {
    const response = await axiosInstance.get('/verificar', {
        headers: { 'Authorization': `Bearer ${token}` },
    });

    return response;


}