import React from "react";
import { FaInstagram, FaEnvelope } from "react-icons/fa"; // Importing icons

const Contact = () => {
  return (
    <div className=" d-flex justify-content-center align-items-center min-vh-100 custom-background p-2" >
      <div className="card p-4 shadow-lg border-0 text-center" style={{ maxWidth: "500px" }} >
        {/* Header */}
        <h1 className="custom-heading-h1 display-5 fw-bold mb-4" style={{color:"#b09f33"}}>Get in Touch</h1>
        <p className="text-muted" style={{color:"black"}}>I'd love to hear from you! Feel free to reach out via email or follow me on Instagram.</p>

        {/* Social Links */}
        <div className="d-flex justify-content-center gap-3 mt-3">
          <a href="https://www.instagram.com/artbyabzek?utm_source=qr&igsh=MXI2MG94YzBpOHY2bQ%3D%3D" target="_blank" className="btn btn-outline-dark d-flex align-items-center gap-2">
            <FaInstagram size={20} /> Instagram
          </a>
          <a href="mailto:abhi1998ydv@gmail.com" className="btn btn-outline-primary d-flex align-items-center gap-2">
            <FaEnvelope size={20} /> Contact Me
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
