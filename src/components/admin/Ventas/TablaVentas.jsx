import React, { useEffect, useState } from 'react'
import { useSaleContext } from '../../../context/SaleContext'
import { ModalDetalle } from './ModalDetalle'
import { FilaVentas } from './FilaVentas'
export const TablaVentas = () => {
    const { listarVentasAdmin, listadoVentas, errorApi, isLoadingSale } = useSaleContext()

    useEffect(() => {
        listarVentasAdmin()

    }, [])


    const [isOpen, setIsOpen] = useState(false) //estado para abrir/cerra modal

    const [detalleVenta, setDetalleVenta] = useState([])

    const [totalVenta, setTotalVenta] = useState(null)


    const handleClickDetalle= (detalle,total)=>{
        setIsOpen(true)
        setDetalleVenta(detalle)
        setTotalVenta(total)
        console.log(detalle);
        
        


    }




    return (
        <div className="card card-custom p-4">
            <h5>Ventas</h5>

            {
                isLoadingSale
                    ?
                    <div className='text-center pt-5 d-flex justify-content-center h-100vh align-items-center'>
                        <span class="spinner-border spinner-border text-primary" aria-hidden="true"></span>
                        <span class="visually-hidden" role="status">Loading...</span>
                    </div>
                    :

                    <div className="table-responsive">
                        <table className="table">
                            <thead className="table-light">
                                <tr>
                                    <th>Fecha</th>
                                    <th>Cliente</th>
                                    <th>Total</th>
                                    <th colSpan={2}>Estado</th>

                                </tr>
                            </thead>
                            <tbody>
                                {
                                    listadoVentas.map((ventas) => {
                                        return <FilaVentas key={ventas._id} fecha={ventas.fecha_venta} total={ventas.total} nombre={ventas.id_comprador.nombre} handleClickDetalle={()=>{handleClickDetalle(ventas.detalle,ventas.total)}}  />
                                    })
                                }


                            </tbody>
                        </table>
                    </div>
            }
            <ModalDetalle isOpen={isOpen} onClose={() => { setIsOpen(false) }} detalle={detalleVenta} total={totalVenta} />
        </div>
    )
}
