import { createContext, useContext, useEffect, useState } from "react";
import { peticionLoginUsuario, peticionRegistrarUsuario, peticionVerificarTokenUsuario } from "../api/usuarios";
import { useNavigate } from "react-router";
import { useCartContext } from "./CartContext";



// 1º paso crear el contexto.
export const AuthContext = createContext();

// 2º A. Crear una función para consumir ese contexto.

export const useAuthContext = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("El AuthContext debe ser implementando a traves del AuthProvider.");
    }
    return context;
}

// 2º B. Crear la funcion proveedora del contexot.
// dentro de ella se definen los estados y funciones del contexto.

export const AuthProvider = ({ children }) => {

    // Acceder al CartContext
    const { obtenerCarritoUsuario } = useCartContext();

    const navigate = useNavigate();

    // comencemos a implementar los estados necesarios para manejar a un Usuario.
    // 1º estado para identificar si el usuario está logueado o no.
    const [estaAutenticado, setEstaAutenticado] = useState(false);
    // 2º estado para acceder a la información (nombre, email, rol, etc..) del usuario.
    const [usuario, setUsuario] = useState(null);
    // estado para manejar el estado de carga del proceso.
    //El spinner dura exactamente lo que tarda la API, ni más ni menos. Vos no controlás ese tiempo, lo controla la API. ✅
    const [isLoading, setIsLoading] = useState(false);
    // estado para manejar errores devueltos por la API.
    const [errorApi, setErrorApi] = useState(false);
    // estado de carga para manejar verificación de login.
    const [isLoadingVerify, setIsLoadingVerify] = useState(true);

    // Estado para identificar si el registro fue exitoso.
    const [registroExitoso, setRegistroExitoso] = useState(false);



    const registrarUsuario = async (dataUsuario) => {
        setIsLoading(true);

        try {
            const respuestaRegistro = await peticionRegistrarUsuario(dataUsuario);
            console.log(respuestaRegistro);
            setRegistroExitoso(true);
        } catch (error) {
            console.log(error);
            setErrorApi(error.response.data.message)
        } finally {
            setIsLoading(false);
        }
    }

    // Por otro lado, podemos definir funciones que se puedan implementar en diferentes componentes, ejemplo, registro y login.

    const loginUsuario = async (credenciales) => {
        setIsLoading(true);
        try {
            const respuestaLogin = await peticionLoginUsuario(credenciales);
            setUsuario(respuestaLogin.data.usuario)
            setEstaAutenticado(true);
            localStorage.setItem('token', respuestaLogin.data.token)
            // seteamos el carrito del usuario CUANDO se loguea.
            obtenerCarritoUsuario();
        } catch (error) {
            console.log(error);
            setErrorApi(error.response.data.message)
        } finally {
            setIsLoading(false);
        }

    }

    /* LOGOUT */

    const logout = () => {
        localStorage.removeItem('token');
        setEstaAutenticado(false);
        setUsuario(null)
        navigate('/')
    }

    /*
        FUNCIÓN PARA VERIFICAR SI EL USUARIO ESTÁ LOGUEADO.
    */

    const verificarLogin = async () => {
        const token = localStorage.getItem('token');
        // Si hay token, lo verifico con la API.
        if (token) {
            try {
                const response = await peticionVerificarTokenUsuario(token)
                setUsuario(response.data)                
                setEstaAutenticado(true)
                obtenerCarritoUsuario();
                console.log('Se ejecuta la verificación de forma exitosa');

            } catch (error) {
                console.log('Error al validar la sesión del usuario a través del token: ', error)
            }
            finally {
                setIsLoadingVerify(false);
            }
        } else {
            console.log('Se ejecuta la verificación pero no se encontro TOKEN en el LS.');

            setUsuario(null);
            setEstaAutenticado(false);
            setIsLoadingVerify(false);
        }

    }


    useEffect(() => {
        verificarLogin();
    }, [])

    return (
        // 2º C. Proveer los estados y funciones, a los elementos hijos del provider.
        <AuthContext.Provider value={
            {
                estaAutenticado,
                usuario,
                isLoading,
                errorApi,
                isLoadingVerify,
                loginUsuario,
                registroExitoso,
                logout,
                registrarUsuario
            }
        }>
            {children}
        </AuthContext.Provider>

    )

} 
