import React from 'react'
import { TablaProductos } from '../../../../components/admin/Productos/TablaProductos'

export const Productos = () => {
    return (
        <main className="main-content p-4">
            <header className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold text-capitalize">Productos</h2>
            </header>

            <div className="container-fluid">
                <TablaProductos/>
            </div>
        </main>
    )
}
