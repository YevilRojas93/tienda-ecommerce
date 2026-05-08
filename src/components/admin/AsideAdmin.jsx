import { Link } from "react-router"
import { useAuthContext } from "../../context/AuthContext"

export const AsideAdmin = () => {
    const { logout } = useAuthContext()
    return (
        <aside className="sidebar-admin d-flex flex-column p-3">
            <div className="text-center mb-4">
                <h4 className="fw-bold text-white">Admin Panel</h4>
                <hr className="text-secondary" />
            </div>

            <nav>
                <Link to={"admin"}
                    className={`sidebar-link `}

                >
                    <i className="fas fa-box"></i> Productos
                </Link>
                <Link to={"admin/ventas"}
                    className={`sidebar-link`}

                >
                    <i className="fas fa-shopping-cart"></i> Compras
                </Link>
            </nav>

            <div className="mt-auto">
                <div className="sidebar-link text-danger">
                    <Link to="/" className="text-white">Volver</Link>
                </div>
            </div>
            <div className="">
                <div className="sidebar-link text-danger" onClick={logout}>
                    <i className="fas fa-sign-out-alt"></i> Salir
                </div>
            </div>
        </aside>
    )
}
