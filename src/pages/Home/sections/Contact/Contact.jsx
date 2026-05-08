import { useState } from "react";
import { useForm } from "react-hook-form";
import { Form } from "./Form";


export const Contact = () => {
    const [messageSend, setMessageSend] = useState(false)

    return (
        <section className="home-contact">
            <div className="home-section contact-inner">
                <div className="section-header">
                    <span className="section-eyebrow">Hablemos</span>
                    <h2 className="section-title contact-title">Contactanos</h2>
                    <p className="section-sub contact-sub">Respondemos en menos de 24 horas</p>
                </div>

                <div className="contact-layout">
                    {/* Info */}
                    <div className="contact-info">
                        <div className="contact-item">
                            <div className="contact-icon"><i className="fas fa-envelope"></i></div>
                            <div>
                                <p className="contact-item-label">Email</p>
                                <p className="contact-item-val">hola@novashop.com.ar</p>
                            </div>
                        </div>
                        <div className="contact-item">
                            <div className="contact-icon"><i className="fas fa-phone"></i></div>
                            <div>
                                <p className="contact-item-label">Teléfono</p>
                                <p className="contact-item-val">+54 341 555-0192</p>
                            </div>
                        </div>
                        <div className="contact-item">
                            <div className="contact-icon"><i className="fas fa-location-dot"></i></div>
                            <div>
                                <p className="contact-item-label">Ubicación</p>
                                <p className="contact-item-val">Rosario, Santa Fe, Argentina</p>
                            </div>
                        </div>
                        <div className="contact-item">
                            <div className="contact-icon"><i className="fas fa-clock"></i></div>
                            <div>
                                <p className="contact-item-label">Horario</p>
                                <p className="contact-item-val">Lun–Vie 9:00 a 18:00 hs</p>
                            </div>
                        </div>
                    </div>

                    {/* Formulario */}


                    {
                        !messageSend
                            ?
                            <Form handleMessageSend={setMessageSend} />

                            :

                            <div className="p-4" style={{
                                background: "#1c1c1c",
                                border: "0.5px solid #e8c547"
                            }}>
                                <div className="d-flex align-items-center mb-3">

                                    <i style={{ fontSize: "20px" }} className="fa fa-check-circle"></i>
                                    <h4 className="ms-2 mb-0">Su mensaje ha sido procesado con éxito</h4>
                                </div>
                                <p className="mb-2">Hemos recibido su consulta, a la brevedad nuestro equipo se comunicará con usted</p>
                                <p>Muchas gracias por confiar en nosotros.</p>
                            </div>

                    }

                </div>
            </div>
        </section>
    )
}
