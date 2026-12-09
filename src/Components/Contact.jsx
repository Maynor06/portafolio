import './Contact.css';
import emailjs from '@emailjs/browser';
import { useRef, useState } from "react";
import ContactJson from './Utils/Contact.json';
import Modal from 'react-bootstrap/Modal';
import { Arrow, GitHub, Gps, Linke } from "./iconos/icons";
import { useLocation } from 'react-router-dom';

const Contact = () => {
  const form = useRef();
  const location = useLocation();
  const [dataform, setDataForm] = useState({ name: '', email: '', asunto: '', message: '' });
  const [modal, setModal] = useState(null);
  const iconMapper = { GitHub: <GitHub />, Linkedin: <Linke />, Gps: <Gps /> };
  const handleInputData = (event) => setDataForm((previous) => ({ ...previous, [event.target.name]: event.target.value }));
  const sendEmail = (event) => {
    event.preventDefault();
    if (Object.values(dataform).some((value) => !value.trim())) return setModal('error');
    emailjs.sendForm('service_mdejbbf', 'template_pgpstxr', form.current, { publicKey: '9VZFudTH34NhOn8UU' }).then(() => {
      setModal('success'); setDataForm({ name: '', email: '', asunto: '', message: '' });
    }, () => setModal('send-error'));
  };
  return <section className="contact-page" id="contacto">
    {location.pathname === '/contact' && <a className="back-home" href="/" aria-label="Regresar al inicio"><Arrow /><span>Inicio</span></a>}
    <div className="contact-section">
    <div className="contact-intro"><span className="section-kicker">Hablemos</span><h2>¿Tienes una idea en mente?</h2><p>Estoy disponible para conversar sobre oportunidades, proyectos y colaboraciones.</p><div className="contact-links">{ContactJson.map((contact) => contact.link ? <a key={contact.name} href={contact.link} target="_blank" rel="noreferrer"><span>{iconMapper[contact.icono]}</span>{contact.name}</a> : <p key={contact.name}><span>{iconMapper[contact.icono]}</span>{contact.name}</p>)}</div></div>
    <div className="contact-panel"><h3>Envíame un mensaje</h3><p>Te responderé lo antes posible.</p><form ref={form} onSubmit={sendEmail} className="contact-form"><div className="contact-fields"><label>Nombre<input type="text" placeholder="Tu nombre" name="name" value={dataform.name} onChange={handleInputData} /></label><label>Correo<input type="email" placeholder="tu@correo.com" name="email" value={dataform.email} onChange={handleInputData} /></label></div><label>Asunto<input type="text" placeholder="¿En qué puedo ayudarte?" name="asunto" value={dataform.asunto} onChange={handleInputData} /></label><label>Mensaje<textarea placeholder="Cuéntame sobre tu proyecto..." name="message" value={dataform.message} onChange={handleInputData} /></label><button className="contact-submit" type="submit">Enviar mensaje</button></form></div>
    </div><Modal show={Boolean(modal)} onHide={() => setModal(null)} centered data-bs-theme="dark"><div className="modalContent"><h2 className="modalTitle">{modal === 'success' ? '¡Mensaje enviado con éxito!' : modal === 'error' ? 'Completa todos los campos para continuar.' : 'No fue posible enviar el mensaje. Inténtalo nuevamente.'}</h2><button onClick={() => setModal(null)} className={`modalButton ${modal === 'success' ? 'accept' : 'error'}`}>Entendido</button></div></Modal>
  </section>;
};
export default Contact;
