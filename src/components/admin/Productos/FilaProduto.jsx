import { useState } from "react";
import { useProductContext } from "../../../context/ProductContext";

export const FilaProduto = ({ id, titulo, descripcion, precio, stock, portada, activo, categoria, handleOnClickEliminar, onClickModificar }) => {
    const [isLoadingLocal, setIsLoadingLocal] = useState(false);
    const { cambiarEstadoProducto } = useProductContext()

    const handleActive = async (id) => {
        setIsLoadingLocal(true)
        try {
            await cambiarEstadoProducto(id)
        } catch (error) {
            console.log(error);
        } finally {
            setIsLoadingLocal(false)
        }
    }

    return (
        <tr>
            <td><img src="https://placehold.co/60x60.png" alt="prod" className="rounded" /></td>
            <td>{titulo}</td>
            <td>${precio}</td>
            <td>{stock}</td>
            <td>{
                isLoadingLocal
                    ?
                    <div className=''>

                        <span class="ms-2 spinner-border spinner-border-sm text-primary" aria-hidden="true"></span>
                        <span class="visually-hidden" role="status">Loading...</span>
                    </div>
                    :
                    activo
                        ?
                        <div className="d-flex justify-content-between align-items-center">
                            <i onClick={() => handleActive(id)} style={{ fontSize: "20px", cursor: "pointer", }} className="mt-1 fa-solid fa-toggle-on d-block text-primary"></i>
                        </div>
                        :
                        <div className="d-flex justify-content-between align-items-center">
                            <i onClick={() => handleActive(id)} style={{ fontSize: "20px", cursor: "pointer", opacity: "0.5" }} className="mt-1 fa-solid fa-toggle-off mt-1 d-block text-secondary"></i>
                        </div>
            }</td>
            <td>
                <button onClick={() => { onClickModificar(id) }} className="btn btn-outline-warning btn-sm me-2"><i className="fas fa-edit"></i></button>
                <button onClick={() => { handleOnClickEliminar({ id, titulo, descripcion }) }} className="btn btn-outline-danger btn-sm"><i className="fas fa-trash"></i></button>
            </td>
        </tr>
    )
}
