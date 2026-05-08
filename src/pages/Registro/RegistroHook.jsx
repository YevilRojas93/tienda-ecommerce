import { useForm } from "react-hook-form"
import { useAuthContext } from "../../context/AuthContext";
import { Link } from "react-router";
import { LuUser, LuMail, LuLock, LuShieldCheck, LuUserPlus, LuCheck } from "react-icons/lu";
import { TbAlertCircle } from "react-icons/tb";

import "./registro.css";

export const RegistroHook = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { isLoading, errorApi, registroExitoso, registrarUsuario } = useAuthContext();

    const onSubmitFunc = async (dataForm) => {
        registrarUsuario(dataForm);
    }

    return (
        <section className="registro-section d-flex align-items-center justify-content-center py-5">
            <div className="container">
                <div className="registro-card mx-auto">

                    {registroExitoso ? (
                        /* ESTADO: ÉXITO */
                        <div className="success-container text-center animate__animated animate__fadeIn">
                            <div className="success-icon-wrapper mb-4">
                                <LuCheck size={80} className="text-success-accent" />
                            </div>
                            <h2 className="text-white fw-bold mb-3">¡Cuenta creada con éxito!</h2>
                            <p className="text-white mb-4">
                                Te hemos enviado un código de verificación. Por favor, revisa tu <strong>bandeja de entrada</strong> (o carpeta de spam) para activar tu perfil.
                            </p>
                            <Link to="/login" className="btn-login-submit w-100 text-decoration-none">
                                Ir al Login
                            </Link>
                        </div>
                    ) : (
                        /* ESTADO: FORMULARIO */
                        <>
                            <div className="registro-header text-center mb-4">
                                <div className="brand-logo-circle mb-3">
                                    <LuUserPlus size={32} className="text-accent" />
                                </div>
                                <h2 className="text-white fw-bold">Crea tu cuenta</h2>
                                <p className="text-white">Únete a nuestra comunidad hoy mismo</p>
                            </div>

                            <form onSubmit={handleSubmit(onSubmitFunc)} className="registro-form">

                                {/* NOMBRE */}
                                <div className="mb-3">
                                    <label className="form-label-custom">Nombre Completo</label>
                                    <div className="input-group-custom">
                                        <LuUser className="input-icon" />
                                        <input
                                            className={`form-input ${errors.nombre ? 'input-error' : ''}`}
                                            type="text"
                                            placeholder="Tu nombre"
                                            {...register('nombre', {
                                                required: "El nombre es obligatorio",
                                                minLength: { value: 6, message: "Mínimo 6 caracteres" }
                                            })}
                                        />
                                    </div>
                                    {errors.nombre && <span className="error-text">{errors.nombre.message}</span>}
                                </div>

                                {/* EMAIL */}
                                <div className="mb-3">
                                    <label className="form-label-custom">Email</label>
                                    <div className="input-group-custom">
                                        <LuMail className="input-icon" />
                                        <input
                                            className={`form-input ${errors.email ? 'input-error' : ''}`}
                                            type="email"
                                            placeholder="correo@ejemplo.com"
                                            {...register('email', {
                                                required: "El email es obligatorio",
                                                pattern: {
                                                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                                    message: "Formato de email inválido"
                                                }
                                            })}
                                        />
                                    </div>
                                    {errors.email && <span className="error-text">{errors.email.message}</span>}
                                </div>

                                {/* PASSWORD */}
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label-custom">Contraseña</label>
                                        <div className="input-group-custom">
                                            <LuLock className="input-icon" />
                                            <input
                                                className={`form-input ${errors.password ? 'input-error' : ''}`}
                                                type="password"
                                                placeholder="••••••••"
                                                {...register('password', {
                                                    required: "Campo obligatorio",
                                                    minLength: { value: 6, message: "Mínimo 6 caracteres" }
                                                })}
                                            />
                                        </div>
                                        {errors.password && <span className="error-text">{errors.password.message}</span>}
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label-custom">Confirmar</label>
                                        <div className="input-group-custom">
                                            <LuShieldCheck className="input-icon" />
                                            <input
                                                className={`form-input ${errors.passwordConfirm ? 'input-error' : ''}`}
                                                type="password"
                                                placeholder="••••••••"
                                                {...register('passwordConfirm', {
                                                    required: "Campo obligatorio",
                                                    validate: (val, { password }) => val === password || "No coinciden"
                                                })}
                                            />
                                        </div>
                                        {errors.passwordConfirm && <span className="error-text">{errors.passwordConfirm.message}</span>}
                                    </div>
                                </div>

                                {errorApi && (
                                    <div className="api-error-box mb-4">
                                        <TbAlertCircle size={18} />
                                        <span>{errorApi}</span>
                                    </div>
                                )}

                                <button className="btn-login-submit w-100 mb-3" type="submit" disabled={isLoading}>
                                    {isLoading ? (
                                        <span className="spinner-border spinner-border-sm"></span>
                                    ) : (
                                        <>Crear Cuenta <LuUserPlus className="ms-2" /></>
                                    )}
                                </button>

                                <p className="text-center text-white small mt-4">
                                    ¿Ya tienes cuenta? <Link to="/login" className="text-accent text-decoration-none fw-bold">Inicia sesión</Link>
                                </p>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
};