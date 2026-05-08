import { Outlet } from 'react-router'
import { AsideAdmin } from './AsideAdmin'
import "./adminLayout.css"

export const AdminLayout = () => {
    return (

        <div className="admin-wrapper">
            <div className="container-fluid">
                <div className="row">
                    <AsideAdmin />
                    <div className="col-12 col-md-9 offset-md-3">
                        <Outlet />

                    </div>

                </div>

            </div>
        </div>

    )
}
