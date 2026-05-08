

export const SpinnerInicial = () => {
    return (
        <div className='text-center pt-5 d-flex justify-content-center h-100vh align-items-center'>
            <span class="spinner-border spinner-border text-primary" aria-hidden="true"></span>
            <span class="visually-hidden" role="status">Loading...</span>
        </div>
    )
}
