import React from "react";
import "./Footer.css";

import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-row">
        <div className="footer-contact">
          <h3>
            Vamos Colaborar <br />
            foto<span>@</span>caioviana.com
          </h3>
          <p className="secondary">
            De ensaios curtos a produções completas — estou sempre aberto a
            colaborações criativas. Sinta-se à vontade para entrar em contato a
            qualquer momento.
          </p>
          <Link to="/contact" className="btn">
            Entre em Contato
          </Link>
        </div>
        <div className="footer-nav">
          <Link to="/" className="footer-nav-item">
            <span>Início</span>
            <span>&#8594;</span>
          </Link>
          <Link to="/work" className="footer-nav-item">
            <span>Trabalhos</span>
            <span>&#8594;</span>
          </Link>
          <Link to="/about" className="footer-nav-item">
            <span>Sobre</span>
            <span>&#8594;</span>
          </Link>
          <Link to="/contact" className="footer-nav-item">
            <span>Contato</span>
            <span>&#8594;</span>
          </Link>
          <Link to="/faq" className="footer-nav-item">
            <span>Dúvidas</span>
            <span>&#8594;</span>
          </Link>
        </div>
      </div>
      <div className="footer-row">
        <div className="footer-header">
          <h1>Caio</h1>
          <h1>Viana</h1>
        </div>
        <div className="footer-copyright-line">
          <p className="primary sm">&copy; Caio Viana 2025</p>
          <p className="primary sm">Eduardo Aleixo Project</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
