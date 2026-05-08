import axios from 'axios';
/*
    Axios: es una librería que nos permite realizar solicitudes al servidor (API), de forma mucho más sencilla que el tipico fetch. 
    1. creamos la instancia base o configuración, a través del método create, podemos especificar la configuración de nuestras futuras peticiones, lo básico es la URL de la API

    URL 
*/

export const axiosInstance = axios.create({ baseURL: 'https://testingnode-hvci.onrender.com/api' });

// Vamos a configurar de forma global las peticiones. En base a la instancia podemos establecer lo que denomina como 'interceptor' 

/* 
    Expresión rudmentaría de la siguiente línea:
    Configuramos los interceptores (intermediarios), de toda petición que se ejecute desde la axiosInstance. Le indicamos que utilicen la siguiente función antes de realizar la petición.
*/
axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config;
})