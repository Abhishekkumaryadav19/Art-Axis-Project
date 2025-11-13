import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import logo from "./asset/logo.jpeg";
// import Login from "../pages/Login";

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  // const cartItems = useSelector((state) => state.cart.cartItems); // Get cart data from Redux
  const cart = useSelector((state) => state.cart); // Get cart state
  const cartItems = cart?.items?.length || 0; 

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">
        <Link className="navbar-brand" to="/home">
          <img src={logo} width="50" height="50" alt="Logo" />
        </Link>

        {/* {currentUser && ( */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
        {/* )} */}

        {/* {currentUser && ( */}
          <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
            <div className="navbar-nav" style={{ textAlign: "center" }}>
            {currentUser && (<span className="navbar-text mx-3 text-white">
                Hello, {currentUser.displayName}
              </span>)}

              {/* Highlight active link using location.pathname */}
              <Link
                className={`nav-link mx-3 text-white ${
                  location.pathname === "/home" ? "active" : ""
                }`}
                to="/home"
              >
                Home
              </Link>
              <Link
                className={`nav-link mx-3 text-white ${
                  location.pathname === "/about" ? "active" : ""
                }`}
                to="/about"
              >
                About
              </Link>
              <Link
                className={`nav-link mx-3 text-white ${
                  location.pathname === "/art" ? "active" : ""
                }`}
                to="/art"
              >
                Gallery
              </Link>
              <Link
                className={`nav-link mx-3 text-white ${
                  location.pathname === "/contact" ? "active" : ""
                }`}
                to="/contact"
              >
                Contact
              </Link>

              {/* Cart Icon and Count */}
              <Link to="/cart" className={`nav-link mx-3 text-white ${
                  location.pathname === "/cart" ? "active" : ""
                }`}>
                {/* <button className=""> */}
                  Cart ({cartItems})
                {/* </button> */}
              </Link>

              {currentUser ?(<button className="btn btn-danger mx-3" onClick={handleLogout}>
                Logout
              </button>) : (<Link className="btn  btn-primary mx-3" to= "/login">
                LogIn / SignUp
              </Link>)}
            </div>
          </div>
        {/* )} */}
      </div>
    </nav>
  );
};

export default Navbar;
