import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Art from "./pages/ArtGallery";
import Contact from "./pages/Contact";
import './index.css';
import WhatsAppButton from "./components/WhatsAppButton";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import PrivateRoute from "./components/PrivateRoute";
import { AuthProvider } from "./context/AuthContext"; // Import AuthProvider and useAuth
import Cart from "./pages/Cart";

const App = () => { // Get current user from context

  return (
    <AuthProvider> {/* Wrap your application in AuthProvider */}
      <Navbar />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup/>} />

        {/* Protected Routes */}
        <Route
          path="/home"
          element={
            // <PrivateRoute>
              <Home />
            // </PrivateRoute>
          }
        />
        <Route
          path="/about"
          element={
            // <PrivateRoute>
              <About />
            // </PrivateRoute>
          }
        />
        <Route
          path="/contact"
          element={
            // <PrivateRoute>
              <Contact />
            // </PrivateRoute>
          }
        />
        <Route
          path="/art"
          element={
            // <PrivateRoute>
              <Art />
            // </PrivateRoute>
          }
        />
          <Route
          path="/cart"
          element={
            // <PrivateRoute>
              <Cart />
            // </PrivateRoute>
          }
        />
     
      </Routes>
    
      {/* <PrivateRoute> */}
        <WhatsAppButton/>
        {/* </PrivateRoute> */}
      {/* Conditionally render WhatsAppButton based on user authentication */}
      
      
      <Footer />
    </AuthProvider>
  );
};

export default App;
