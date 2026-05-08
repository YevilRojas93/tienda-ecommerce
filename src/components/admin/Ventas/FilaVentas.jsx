

export const FilaVentas = ({ fecha, total, nombre, handleClickDetalle }) => {


    return (
        <tr>
            <td>{fecha}</td>
            <td>{nombre}</td>
            <td>${total}</td>
            <td><span className="badge bg-success">Completado</span></td>
            <td><button onClick={() => { handleClickDetalle() }}><i class="fa-solid fa-ellipsis-vertical"></i> </button></td>
        </tr>
    )

}