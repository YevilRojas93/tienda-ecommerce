import { Navigate, Outlet } from "react-router";
import { useAuthContext } from "./context/AuthContext"

export const RutasProtegidasAdmin = () => {
    const { usuario, estaAutenticado, isLoadingVerify } = useAuthContext();
    /* 
        Analizar si el usuario está autenticado, si es así 'lo dejamos pasar', caso contrario redireccionamos.
    */

    if (!isLoadingVerify) {
        if (!estaAutenticado) return <Navigate to="/login" replace /> // aca se produce el redireccionamiento hacía login.
        if (usuario.rol != 'admin') return <Navigate to="/" replace /> // El usuario NO es admin.
    }
    return (
        <> <Outlet /> </>
    )
}
