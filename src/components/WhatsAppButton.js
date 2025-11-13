import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const WhatsAppButton = () => {
  // const { currentUser } = useAuth();
  const phoneNumber = "9580108961"; // Replace with your WhatsApp number
  const message = "Hello, I need more information!";

  return  ( // ✅ Use ternary operator or direct JSX return
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        backgroundColor: "#25D366",
        color: "white",
        borderRadius: "50%",
        width: "50px",
        height: "50px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textDecoration: "none",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
      }}
    >
      <FaWhatsapp size={40} />
    </a>
 )// ✅ Return null if the user is not authenticated
};

export default WhatsAppButton;
