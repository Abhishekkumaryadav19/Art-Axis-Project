import React, { useState } from "react";
import ArtCard from "../components/ArtCard";
import { artData } from "../components/artData"; 
import Modal from "react-bootstrap/Modal";


const Art = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedArt, setSelectedArt] = useState(null);
  const [visibleCount, setVisibleCount] = useState(6);
  const [loadingMore, setLoadingMore] = useState(false);

  const handleViewClick = (art) => {
    setSelectedArt(art);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedArt(null);
  };

  const handleBuyNow = (art) => {
    alert(`Please Login Then Buying ${art.title} for ₹${art.price}`);
  };

  const handleSeeMore = () => {
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + 6, artData.length));
      setLoadingMore(false);
    }, 1000);
  };

  return (
    <div className="art-page min-vh-100 custom-background">
      <div className="container text-center py-5">
        <h1 className="custom-heading-h1 display-4 fw-bold text-black">Art Gallery</h1>
        <h4 className="text-blue">Discover and buy amazing hand-drawn artworks.</h4>
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {artData.slice(0, visibleCount).map((art) => (
            <div className="col max-h-100" key={art.id}>
              <ArtCard
                art={art}
                onViewClick={handleViewClick}
                onBuyNow={handleBuyNow}
              />
            </div>
          ))}
        </div>

        {visibleCount < artData.length && !loadingMore && (
          <button className="custom-button btn btn-primary mt-4" onClick={handleSeeMore}>
            See More
          </button>
        )}

        {loadingMore && (
          <div className="d-flex justify-content-center align-items-center mt-4">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}
      </div>

      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton style={{ backgroundColor: '#d5ddb5' }}>
          <Modal.Title style={{ color: "#b09f33" }} className="custom-heading-h1">{selectedArt?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ backgroundColor: '#d5ddb5' }}>
          <img src={selectedArt?.image} alt={selectedArt?.title} className="img-fluid" onContextMenu={(e) => e.preventDefault()} draggable="false"/>
          <br /><br />
          <p>{selectedArt?.description}</p>
          <p><strong>Price: ₹ {selectedArt?.price}</strong></p>
        </Modal.Body>
        <Modal.Footer style={{ backgroundColor: '#d5ddb5' }}>
          <button className="custom-button btn btn-secondary" onClick={handleCloseModal}>
            Close
          </button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Art;
