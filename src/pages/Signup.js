import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const { signupWithEmail, currentUser} = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState(""); // State for storing the user's name
  const [error, setError] = useState(""); // To display error messages

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await signupWithEmail(email, password, name); // Pass name along with email and password
      navigate("/home"); // Redirect to home page after successful signup
    } catch (error) {
      setError("Failed to sign up. Please try again.");
      console.error(error.message);
    }
  };

  useEffect(() => {
    if (currentUser) {
      navigate("/home"); // Redirect if already logged in
    }
  }, [currentUser, navigate]);
  


  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center p-3">
      <div className="row justify-content-center w-100">
        <div className="col-lg-6 col-md-8 col-12">
          <div className="card shadow-lg rounded-3">
            <div className="card-body p-5">
              <h2 className="custom-heading-h2 text-center mb-4 text-primary">Sign Up</h2>
              {error && <div className="alert alert-danger">{error}</div>}{" "}
              {/* Display error message */}
              {/* Signup Form */}
              <form onSubmit={handleSignup}>
                <div className="mb-4">
                  <label htmlFor="name" className="form-label">
                    Name
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    id="name"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="email" className="form-label">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    id="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="password" className="form-label">
                    Password
                  </label>
                  <input
                    type="password"
                    className="form-control form-control-lg"
                    id="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="custom-button btn btn-primary w-100 py-2 fs-5"
                >
                  Sign Up
                </button>
              </form>
              
              <hr className="my-4" />
              <div className="text-center">
                <p>Already have an account?</p>
                <button
                  onClick={() => navigate("/login")}
                  className="custom-button btn btn-secondary w-100 py-2 fs-5"
                >
                  Login
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
