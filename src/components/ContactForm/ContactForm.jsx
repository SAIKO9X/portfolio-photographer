import React from "react";
import "./ContactForm.css";

const ContactForm = () => {
  return (
    <div className="contact-form">
      <div className="contact-form-row">
        <div className="contact-form-row-copy-item">
          <p className="primary sm">Vamos criar juntos</p>
        </div>
        <div className="contact-form-row-copy-item">
          <p className="primary sm">(Sessão — 07)</p>
        </div>
        <div className="contact-form-row-copy-item">
          <p className="primary sm">&copy; 2025</p>
        </div>
      </div>

      <div className="contact-form-row">
        <div className="contact-form-col">
          <div className="contact-form-header">
            <h3>Inicie uma Conversa</h3>
            <p>
              Tem uma história em mente? Vamos trazê-la à vida. Adoraria ouvir
              no que você está trabalhando e explorar como podemos colaborar.
            </p>
          </div>
          <div className="contact-form-availability">
            <p className="primary sm">Disponível para Projetos</p>
            <p className="primary sm">Clientes em todo o mundo</p>
          </div>
        </div>
        <div className="contact-form-col">
          <div className="form-item">
            <input type="text" placeholder="Nome" />
          </div>
          <div className="form-item">
            <input type="text" placeholder="Email" />
          </div>
          <div className="form-item">
            <textarea type="text" rows={6} placeholder="Sua mensagem" />
          </div>
          <div className="form-item">
            <button className="btn">Enviar Mensagem</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
