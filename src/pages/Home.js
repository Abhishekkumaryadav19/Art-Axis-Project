import React from "react";
import { Link } from "react-router-dom";
import '../index.css';
import home from "../components/asset/art1.jpeg"

const Home = () => {
  return (
    <div
      className="d-flex justify-content-center align-items-center text-center min-vh-100 text-white custom-background"
    >
      <div className="container">
      <img 
              src={home}
              alt="home"
              className="img-fluid rounded-circle shadow-lg artist-img"
              style={{ 
                maxWidth: "20%", // Make sure image doesn't overflow
                height: "auto", // Maintain aspect ratio
                border: "5px solid #89a7ad" 
              }}
              onContextMenu={(e) => e.preventDefault()} 
              draggable="false"
            />
        <h1 className="custom-heading-h1 display-4 fw-bold text-black">Welcome to the Art Gallery</h1>
        <p className="lead text-black">Discover stunning hand-drawn artworks from talented artists around the world.</p>
        <Link to="/art" className="custom-button btn btn-primary btn-lg">Explore My Art</Link>
      </div>
    </div>
  );
};

export default Home;
