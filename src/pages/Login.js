import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import GoogleButton from "react-google-button";

const Login = () => {
  const { loginWithEmail, currentUser ,googleSignIn} = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // To display error messages

  useEffect(() => {
    if (currentUser) {
      // Redirect if user is already logged in
      navigate("/home");
    }
   
    
  }, [currentUser, navigate]); 

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await loginWithEmail(email, password);
      navigate("/home"); // Redirect after successful login
    } catch (error) {
      setError("Failed to log in. Please check your credentials.");
      console.error(error.message);
    }
  };

  // if (currentUser) {
  //   navigate("/home"); // Redirect if user is already logged in
  // }

  const handleGoogleSignup = async () => {
    try {
      await googleSignIn();
      navigate("/home");
    } catch (error) {
      setError("Google sign-in failed. Please try again.");
      console.error(error.message);
    }
  };

  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center">
      <div className="row justify-content-center w-100">
        <div className="col-lg-6 col-md-8 col-12">
          <div className="card shadow-lg rounded-3">
            <div className="card-body p-5">
              <h2 className="custom-heading-h2 text-center mb-4 text-primary">Login</h2>

              {error && <div className="alert alert-danger">{error}</div>}

              {/* Email & Password Form */}
              <form onSubmit={handleLogin}>
                <div className="mb-4">
                  <label htmlFor="email" className="form-label">Email Address</label>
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
                  <label htmlFor="password" className="form-label">Password</label>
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

                <button type="submit" className=" custom-button btn btn-primary w-100 py-2 fs-5">
                  Login
                </button>
              </form>

              <div className="custom-button text-center mt-4 w-100">
                <GoogleButton
                style={{width:'100%'}}
                  onClick={handleGoogleSignup}
                  
                />
              </div>

              <hr className="my-4" />

              <div className="text-center">
                <p>Don't have an account?</p>
                <button
                  onClick={() => 
                    
                    navigate("/signup")
                   }
                  className="custom-button btn btn-secondary w-100 py-2 fs-5"
                >
                  Signup
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
