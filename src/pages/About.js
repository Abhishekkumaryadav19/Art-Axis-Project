import React from "react";
import profile from '../components/asset/profilePhoto.jpeg';

const About = () => {
  return (
    <div className="py-5 vh-100 custom-background">
      <div className="container">
        <div className="row align-items-center">
          {/* Left Column - Image */}
          <div className="col-12 col-md-4 text-center mb-3 mb-md-0">
            <img 
              src={profile}
              alt="Artist"
              className="img-fluid rounded-circle shadow-lg artist-img"
              style={{ 
                maxWidth: "45%", // Make sure image doesn't overflow
                height: "auto", // Maintain aspect ratio
                border: "5px solid #89a7ad" 
              }}
              onContextMenu={(e) => e.preventDefault()} 
              draggable="false"
            />
          </div>

          {/* Right Column - About Text */}
          <div className="col-12 col-md-6">
            <h1 className="custom-heading-h1 display-4 fw-bold text-black mb-3 text-center">About the Artist</h1>
            <p className="lead text-black mb-4">
              Hi, I’m a passionate artist who finds joy in creating expressive and meaningful artworks.<br />
              My journey began as a self-taught illustrator, and over the years, I have developed a unique style 
              that blends emotions with creativity.
            </p>
            <p className="text-black mb-4">
              Every brushstroke and pencil sketch reflects a deep connection with art and storytelling.<br /> 
              From mesmerizing landscapes to intricate portraits, my work is inspired by nature, emotions, 
              and the world around us.
            </p>
            {/* <div className="col-12 col-md-4">
            <Link to="/art" className="btn btn-primary btn-lg">Explore My Art</Link>
            </div> */}
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
