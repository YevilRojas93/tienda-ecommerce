
import { Route, Routes } from 'react-router'
import './App.css'
import { Cabecera } from './components/Cabecera/Cabecera'
import { Contacto } from './pages/Contacto/Contacto'
import { DetalleProducto } from './pages/DetalleProducto/DetalleProducto'
import { Tienda } from './pages/Tienda/Tienda'
import { Registro } from './pages/Registro/Registro'
import { RegistroHook } from './pages/Registro/RegistroHook'
import { Login } from './pages/Login/Login'
import { useAuthContext } from './context/AuthContext'
import { SpinnerInicial } from './components/SpinnerInicial/SpinnerInicial'
import { CarritoAside } from './components/CarritoAside/CarritoAside'
import { Carrito } from './pages/Carrito/Carrito'

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import MisCompras from './pages/MisCompras/MisCompras'
import { CompraExitosa } from './pages/CompraExitosa/CompraExitosa'
import { RutasProtegidas } from './RutasProtegidas'
import { RutasProtegidasAdmin } from './RutasProtegidasAdmin'
import { ClientLayout } from './components/ClientLayout/ClientLayout'

import { AdminLayout } from './components/admin/AdminLayout'
import { Productos } from './pages/admin/Dashboard/Productos/productos'
import { Ventas } from './pages/admin/Dashboard/Ventas/Ventas'
import { Home } from './pages/Home/Home'
import { useScrollToTopOnNav } from './hooks/useScrollToTopOnNav'


function App() {
  const { isLoadingVerify } = useAuthContext()

  useScrollToTopOnNav()

  return (

    // 3º. A. Encerrar toda la aplicación con el proveedor del contexto.
    <>
      {
        isLoadingVerify

          ?
          <SpinnerInicial />
          :

          <>

            <Routes>

              {/* Subgrupo de rutas que implementan <ClientLayout/> */}
              <Route element={<ClientLayout />}>
                <Route path='/' element={<Home />} />
                <Route path='registro' element={<RegistroHook />} />
                <Route path='login' element={<Login />} />
                {/* Rutas publicas */}
                <Route path='tienda' element={<Tienda />} />
                <Route path='contacto' element={<Contacto />} />
                <Route path='producto/detalle/:id' element={<DetalleProducto />} />
                <Route path='carrito' element={<Carrito />} />

                {/* Rutas Privadas para clientes logueados. */}
                <Route element={<RutasProtegidas />} >
                  <Route path='mis-compras' element={<MisCompras />} />
                  <Route path='compra-exitosa' element={<CompraExitosa />} />
                </Route>
              </Route>

              {/* Subgrupo de rutas implementadas para las vistas del Admin */}
              <Route element={<RutasProtegidasAdmin />} >
                <Route element={<AdminLayout />}>
                  <Route path='admin' element={<Productos />} />
                  <Route path='admin/ventas' element={<Ventas />} />
                </Route>
              </Route>

            </Routes>



            <ToastContainer />
          </>

      }


    </>


  )
}

export default App