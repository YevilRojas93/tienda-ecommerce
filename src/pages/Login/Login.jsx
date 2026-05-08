import { useForm } from "react-hook-form"
import { useEffect } from "react";
import { useNavigate, useSearchParams, Link } from "react-router";
import { useAuthContext } from "../../context/AuthContext";
import { LuMail, LuLock, LuLogIn } from "react-icons/lu";
import { TbAlertCircle } from "react-icons/tb";

import "./login.css";

export const Login = () => {


    const [params] = useSearchParams();
    const callbackURL = params.get("callback") || null;
    const { errorApi, isLoading, estaAutenticado, loginUsuario } = useAuthContext();
    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmitFunc = async (data) => {
        loginUsuario(data);
    }

    useEffect(() => {
        if (estaAutenticado) {
            navigate(callbackURL || "/");
        }
    }, [estaAutenticado, callbackURL, navigate]);

    return (
        <section className="login-section py-3 d-flex align-items-center justify-content-center">
            <div className="container">
                <div className="login-card mx-auto">
                    <div className="login-header text-center mb-4">
                        <div className="brand-logo-circle mb-3">
                            <LuLock size={32} className="text-accent" />
                        </div>
                        <h2 className="text-white fw-bold">Bienvenido</h2>
                        <p className="text-white">Ingresa tus credenciales para continuar</p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmitFunc)} className="login-form">

                        {/* INPUT EMAIL */}
                        <div className="mb-3">
                            <label className="form-label-custom">Email</label>
                            <div className="input-group-custom">
                                <LuMail className="input-icon" />
                                <input
                                    className={`form-input ${errors.email ? 'input-error' : ''}`}
                                    style={{paddingLeft:"2.2rem"}}
                                    type="email"
                                    placeholder="ejemplo@correo.com"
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

                        {/* INPUT PASSWORD */}
                        <div className="mb-4">
                            <label className="form-label-custom">Contraseña</label>
                            <div className="input-group-custom">
                                <LuLock className="input-icon" />
                                <input
                                    className={`form-input ${errors.password ? 'input-error' : ''}`}
                                     style={{paddingLeft:"2.2rem"}}
                                    type="password"
                                    placeholder="••••••••"
                                    {...register('password', {
                                        required: "La contraseña es obligatoria",
                                        minLength: { value: 6, message: "Mínimo 6 caracteres" }
                                    })}
                                />
                            </div>
                            {errors.password && <span className="error-text">{errors.password.message}</span>}
                        </div>

                        {/* MENSAJE DE ERROR API */}
                        {errorApi && (
                            <div className="api-error-box mb-3">

                                <TbAlertCircle size={18} />
                                <span>{errorApi}</span>
                            </div>
                        )}

                        <button className="btn-login-submit w-100 mb-3" type="submit" disabled={isLoading}>
                            {isLoading ? (
                                <span className="spinner-border spinner-border-sm"></span>
                            ) : (
                                <>Ingresar <LuLogIn className="ms-2" /></>
                            )}
                        </button>

                        <p className="text-center text-white small mt-4">
                            ¿No tienes una cuenta? <Link to="/registro" className="text-accent text-decoration-none fw-bold">Regístrate aquí</Link>
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
};