import { useState } from "react"
import { peticionRegistrarUsuario } from "../../api/usuarios";


export const Registro = () => {

    // implementación de estado para almacenar los valores de los inputs. Tenemos dos opciones, la primera sería crear un estado para cada uno de los inputs, otro sería crear un solo estado tipo 'objeto' que cada una de sus propiedades almacene un valor del input, este ultimo es el que vamos a utilizar.

    /* 
        Ejemplo, opción 1. Esta opción se utiliza para inputs especificos, por ejemplo, para manejar los inputs de tipo 'file' o archivo..

        const [nombre,setNombre] = useState('');
        const [email,setEmail] = useState('');
        const [password,setPassword] = useState('');
    */

    // OPCIÓN 2: agrupo todos los valore de los inputs en un objeto, generalmente, se hace para un manejo más sencillo y valores de un mismo tipo (string,number,etc..). Las propiedades de este obj, deben coincidir con los nombres (names) de los inputs

    const [formValues, setFormValues] = useState({ nombre: "", email: "", password: "", passwordConfirm: "" })

    const [formErrors, setFormErrors] = useState({ nombre: "", email: "", password: "", passwordConfirm: "" });

    const [errorApi, setErrorApi] = useState(null)
    const [isLoading, setIsLoading] = useState(false);
    const [registroExitoso, setRegistroExitoso] = useState(false);
    /* 
        Para poder almacenar los valores de los inputs dentro del estado, vamos a utilizar el evento 'onChange' de cada uno de ellos, para que cada vez que se modifiquen, automaticamente se agreguen al estado.

        Para facilitar esta tarea vamos a desarrollar una función que nos permita manejar este proceso. Esta función no sirve para poder manejar los cambios que se realicen en los diferentes inputs, identifcando el input a través de su name, y su valor a través de la propiedad value. 

        La idea es asignar estos valores al estado prinicipal, es decir, al objeto que contiene todas las propiedades correspondientes a los input del form.
    */

    const onChangeHandle = (event) => {

        console.log(event.target.name);
        console.log(event.target.value);
        setFormValues({ ...formValues, [event.target.name]: event.target.value });

        /* 
            {
                nombre: "", email: "", password: "", passwordConfirm: "",
                nombre: "Juan Perez"
            }
        
            resultado final -> {nombre: "Juan Perez", email: "", password: "", passwordConfirm: ""}

            La proxima vez que se cambie un input, ejmplo, email:
            {
                nombre: "Juan Perez", email: "", password: "", passwordConfirm: "",
                email:"juan@gmail.com"
               
            }
                resultado final -> {nombre: "Juan Perez",   email:"juan@gmail.com" , password: "", passwordConfirm: ""}
        */


        /* 

        ❌ Ejemplo ERRONEO o Javascript puro.
         formValues[event.target.name] = event.target.value;
            formValues.nombre = 'Yevil'
            formValues.password = '123123'
        */


    }

    /* input.addEventListener('change', (event) => {
        onChangeHandle(event)
    })
        */


    /*
        ENVIO DE LOS DATOS DEL FORMULARIO: vamos a utilizar una función, y esta la asignamos al evento onSubmit del formulario.
    */

    const onSubmitHandle = async (event) => {
        event.preventDefault();

        // Validación de los datos del formulario.

        /*
            Problema técnico referente a como trabaja el set de los estado en React, esta función es asincrona..
        */

        let errores = {};

        if (formValues.nombre.length < 5) {
            errores = { ...errores, nombre: "El nombre debe contener al menos 4 carácteres." }
        }

        if (formValues.email.length < 5) {
            errores = { ...errores, email: "El email debe contener al menos 4 carácteres." }
        }

        if (formValues.password.length < 5) {
            errores = { ...errores, password: "El password debe contener al menos 4 carácteres." }
        }


        if (formValues.password !== formValues.passwordConfirm) {
            errores = { ...errores, passwordConfirm: "El password debe coincidir." };
        }

        setFormErrors(errores); // esta función es asincrona no se actualiza al instante el estado.


        /* 
            Envío de los valores del formulario a la API para proceder al registro del usuario. 
        */
        setIsLoading(true);

        try {
            const respuestaRegistro = await peticionRegistrarUsuario(formValues);
            console.log(respuestaRegistro);
            setRegistroExitoso(true);
        } catch (error) {
            console.log(error.response.data.message)
            setErrorApi(error.response.data.message)
        } finally {
            setIsLoading(false);
        }



    }

    return (
        <section className="py-4">
            <div className="container">
                <h2 className="text-center mb-3">Registro de usuarios</h2>

                {
                    registroExitoso
                        ?
                        <div className="w-50 mx-auto p-4 border bg-success text-white text-center my-4 rounded">
                            <h2>Cuenta creada con éxito!</h2>
                            <p>Su cuenta ya fue creada, ahora necesitamos que verifique su correo electronico en busca del código de verificación que hemos envíado.</p>
                        </div>
                        :
                        <form onSubmit={(e) => onSubmitHandle(e)} className="w-50 mx-auto p-4 border border-primary rounded">
                            <div className="mb-3">
                                <label className="form-label" htmlFor="">Nombre</label>
                                <input onChange={(e) => onChangeHandle(e)} className="form-control" type="text" placeholder="Nombre completo" name="nombre" />
                                {
                                    formErrors.nombre &&
                                    <p className="text-danger text-xs">{formErrors.nombre}</p>
                                }
                            </div>
                            <div className="mb-3">
                                <label className="form-label" htmlFor="">Email</label>
                                <input onChange={(e) => onChangeHandle(e)} className="form-control" type="email" placeholder="Correo electronico" name="email" />
                                {
                                    formErrors.email &&
                                    <p className="text-danger text-xs">{formErrors.email}</p>
                                }
                            </div>
                            <div className="mb-3">
                                <label className="form-label" htmlFor="">Contraseña</label>
                                <input onChange={(e) => onChangeHandle(e)} className="form-control" type="password" placeholder="" name="password" />
                                {
                                    formErrors.password &&
                                    <p className="text-danger text-xs">{formErrors.password}</p>
                                }
                            </div>
                            <div className="mb-3">
                                <label className="form-label" htmlFor="">Confirmar contraseña</label>
                                <input onChange={(e) => onChangeHandle(e)} className="form-control" type="password" placeholder="" name="passwordConfirm" />
                                {
                                    formErrors.passwordConfirm &&
                                    <p className="text-danger text-xs">{formErrors.passwordConfirm}</p>
                                }
                            </div>


                            {
                                errorApi &&
                                <p className="text-danger text-center">{errorApi}</p>
                            }

                            <button className="btn btn-outline-primary" type="submit">
                                {
                                    isLoading
                                        ?
                                        'Cargando..'
                                        :
                                        'Registrarme'
                                }
                            </button>
                        </form>

                }




            </div>
        </section>
    )
}
