import { TablaVentas } from "../../../../components/admin/Ventas/TablaVentas"


export const Ventas = () => {
    return (
        <main className="main-content p-4">
            <header className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold text-capitalize">Ventas</h2>
            </header>

            <div className="container-fluid">
                <TablaVentas />

            </div>
        </main>
    )
}
