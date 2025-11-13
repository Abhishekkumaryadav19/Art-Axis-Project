import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart } from '../features/cartSlice';
import { useAuth } from '../context/AuthContext';

const ArtCard = ({ art, onViewClick, onBuyNow }) => {
  const { currentUser } = useAuth();
  const dispatch = useDispatch();
  const cartItem = useSelector((state) =>
    state.cart.items.find((item) => item.id === art.id)
  );
  
  const [quantity, setQuantity] = useState(cartItem ? cartItem.quantity : 0);

  useEffect(() => {
    setQuantity(cartItem ? cartItem.quantity : 0);
  }, [cartItem]);

  const handleIncrease = () => {
    if(currentUser){
      setQuantity(prev => prev + 1);
      dispatch(addToCart({ ...art, quantity: 1 })); // Add one more item
    }
    else{
      alert("Please login Then add to cart")
    }
    
  };

  const handleDecrease = () => {
    if(currentUser){
      if (quantity > 1) {
        setQuantity(prev => prev - 1); 
        dispatch(removeFromCart(art.id)); 
      } else {
        setQuantity(0);
        dispatch(removeFromCart(art.id)); 
      }
    }
    else{
      alert("Please login Then remove to card")
    }
   
  };

  return (
    <div className="card shadow-sm border-light rounded d-flex flex-column" style={{ height: '100%' }}>
      <img 
        src={art.image} 
        alt={art.title} 
        className="card-img-top" 
        style={{ objectFit: 'cover', height: '350px' }}  
        onContextMenu={(e) => e.preventDefault()} 
        draggable="false" 
      />
      <div className="card-body d-flex flex-column" style={{ flex: 1 }}>
        <h5 className="card-title text-truncate" style={{ color: "#b09f33" }}>{art.title}</h5>
        <p className="card-text text-truncate" style={{ maxHeight: '60px', overflow: 'hidden', color: 'grey' }}>
          {art.description}
        </p>
        <div className="mt-auto">
          <p><strong>Price: ₹ {art.price}</strong></p>
          
          {/* Quantity Selector Directly Updates Cart */}
          <div className="d-flex align-items-center justify-content-center mb-2">
            <button className="btn btn-danger btn-sm" onClick={handleDecrease} disabled={quantity === 0}>-</button>
            <span className="mx-2 fw-bold" >{quantity}</span>
            <button className="btn btn-primary btn-sm" onClick={handleIncrease}>+</button>
          </div>

          <button className="custom-button btn btn-primary w-100 mt-2" onClick={() => onViewClick(art)}>
            View
          </button>
          <button className="custom-button btn btn-success w-100 mt-2" onClick={() => onBuyNow(art, quantity)}>
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArtCard;
