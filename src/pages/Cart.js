import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, clearCart, addToCart } from "../features/cartSlice";
import { useAuth } from "../context/AuthContext";

const Cart = () => {
  const { currentUser } = useAuth();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items); // Get cart items

  // Increase quantity by 1
  const handleIncrease = (item) => {

    currentUser?dispatch(addToCart({ ...item, quantity: 1 })):alert("Please login Then add to cart")
  };

  // Decrease quantity
  const handleDecrease = (item) => {
    if(currentUser){
        dispatch(removeFromCart(item.id)); // Decrease quantity
    }
    else{
      alert('Please Login Then remove to cart')
    }
  };

  const handleCheckoutCart = ()=>{
    alert('Please Login Then CheckOutCart')
  }

  // Clear the cart
  const handleClearCart = () => {
    dispatch(clearCart());
  };

  return (
    <div className="cart-page min-vh-100 custom-background">
      <div className="container py-5">
        <h1 className="custom-heading-h1 display-4 fw-bold text-center text-black mb-4">Shopping Cart</h1>
        <div className="row g-4">
          {cartItems.length === 0 ? (
            <div className="col-12 text-center">
              <p className="h4 text-muted">Your cart is empty</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div className="col-sm-12 col-md-6 col-lg-4" key={item.id}>
                <div className="card shadow-sm border-light rounded">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="card-img-top" 
                    style={{ objectFit: "cover", height: "350px" }} 
                    onContextMenu={(e) => e.preventDefault()} 
                    draggable="false"
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{item.title}</h5>
                    <p className="card-text"><strong>Price: ₹ {item.price}</strong></p>
                    
                    {/* Quantity buttons */}
                    <div className="d-flex align-items-center justify-content-center mb-2">
                      <button 
                        className="custom-button btn btn-danger btn-sm" 
                        onClick={() => handleDecrease(item)} 
                        disabled={item.quantity === 0}
                      >
                        -
                      </button>
                      <span className="mx-2 fw-bold">{item.quantity}</span>
                      <button 
                        className="custom-button btn btn-primary btn-sm" 
                        onClick={() => handleIncrease(item)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Actions if cart is not empty */}
        {cartItems.length > 0 && (
          <div className="mt-4 d-flex justify-content-center">
            <button className="custom-button btn btn-danger mx-2" onClick={handleClearCart}>
              Clear Cart
            </button>
            <button className="custom-button btn btn-success" onClick={handleCheckoutCart}>
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
