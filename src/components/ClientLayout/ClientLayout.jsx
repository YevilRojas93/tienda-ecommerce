import { Outlet } from 'react-router'
import { Cabecera } from '../Cabecera/Cabecera'
import { Footer } from '../Footer/Footer'
import { CarritoAside } from '../CarritoAside/CarritoAside'

export const ClientLayout = () => {
    return (
        <>
         
            <Cabecera />
            <CarritoAside />
            <Outlet />
            <Footer/>
        </>
    )
}
