import { Navigate, Outlet } from "react-router";
import { useAuthContext } from "./context/AuthContext"

export const RutasProtegidas = () => {
    const {estaAutenticado, isLoadingVerify} = useAuthContext();
    /* 
        Analizar si el usuario está autenticado, si es así 'lo dejamos pasar', caso contrario redireccionamos.
    */

        if(!isLoadingVerify){
            if(!estaAutenticado) return <Navigate to="/login" replace /> // aca se produce el redireccionamiento hacía login.
        }
  return <Outlet/> // Outlet en este caso sería el contenido solicitado, ej: /mis-compras -> el componente mis compras.
}
