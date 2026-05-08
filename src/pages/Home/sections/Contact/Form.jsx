import React, { useState } from 'react'
import { useForm } from 'react-hook-form';

export const Form = ({ handleMessageSend }) => {

    const [isLoading, setIsLoading] = useState(false)


    const { register, handleSubmit, formState: { errors } } = useForm();
    // Función que desencadena el proceso de envío del formulario
    const onSubmitForm = async (data) => {
        console.log(data)

        setIsLoading(true);
        // Realizar un envío o notificación a la administración..
        await new Promise((resolve, reject) => {
            return setTimeout(() => {
                resolve('prueba')
            }, 2000)
        })
        handleMessageSend(true)
        setIsLoading(false);


    }

    return (
        <form className="contact-form" onSubmit={handleSubmit(onSubmitForm)}>
            <div className="form-row">
                <div className="form-field">
                    <label className="form-label">Nombre</label>
                    <input className="form-input" type="text" placeholder="Tu nombre"
                        {
                        ...register('nombre', {
                            required: { value: true, message: "El nombre es obligatorio." },
                            minLength: { value: 4, message: "El nombre debe contener al menos 4 carácteres." }
                        })
                        }
                    />
                    {
                        errors.nombre &&
                        <p className="text-danger">{errors.nombre.message}</p>
                    }
                </div>
                <div className="form-field">
                    <label className="form-label">Email</label>
                    <input className="form-input" type="email" placeholder="tu@email.com"
                        {
                        ...register('email', {
                            required: { value: true, message: "El campo email es obligatorio." },
                            minLength: { value: 6, message: "El email debe contener al menos 6 carácteres." },
                            pattern: {
                                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                message: "El email debe tener un formato válido."
                            }
                        })
                        }
                    />
                    {
                        errors.email &&
                        <p className="text-danger">{String(errors.email.message)}</p>
                    }
                </div>
            </div>
            <div className="form-field">
                <label className="form-label">Asunto</label>
                <input className="form-input" type="text" placeholder="¿En qué te podemos ayudar?"
                    {
                    ...register('asunto')
                    }
                />

            </div>
            <div className="form-field">
                <label className="form-label">Mensaje</label>
                <textarea className="form-input form-textarea" placeholder="Escribí tu consulta..."
                    {
                    ...register('mensaje', {
                        required: { value: true, message: "El mensaje es obligatorio." },
                        minLength: { value: 4, message: "El mesaje debe contener al menos 4 carácteres." }
                    })
                    }
                />
                {
                    errors.mensaje &&
                    <p className="text-danger">{errors.mensaje.message}</p>
                }
            </div>
            <button type="submit" className="btn-hero-primary">
                {
                    !isLoading
                        ?
                        <>
                            <i className="fas fa-paper-plane"></i>
                            <span>Enviar mensaje</span>
                        </>

                        :
                        <div className='text-center d-flex justify-content-center h-100vh align-items-center'>
                            Cargando..
                            <span className=" ms-1 spinner-border spinner-border-sm  spinner-border text-black" aria-hidden="true"></span>
                            <span className="visually-hidden" role="status">Loading...</span>
                        </div>

                }
            </button>
        </form>
    )
}
