import React, { useContext, useState, useEffect, createContext } from "react";
import { auth } from "../firebase/firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, updateProfile, signInWithPopup ,GoogleAuthProvider,getRedirectResult, signInWithRedirect} from "firebase/auth";
// import { GoogleAuthProvider } from "firebase/auth/web-extension";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);
  
    useEffect(() => {
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        setCurrentUser(user);
        setLoading(false);
      });
  
      // Handle Google sign-in redirect result
      const handleRedirectResult = async () => {
        try {
          const result = await getRedirectResult(auth);
          if (result) {
            setCurrentUser(result.user);
            console.log("User signed in with Google:", result.user);
          }
        } catch (error) {
          console.error("Error retrieving redirect result:", error.message);
        }
      };
  
      handleRedirectResult();
      return unsubscribe;
    }, []);
  
    const signupWithEmail = async (email, password, name) => {
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName: name });
      } catch (error) {
        console.error("Error signing up", error);
        throw error;
      }
    };
  
    const loginWithEmail = (email, password) => {
      return signInWithEmailAndPassword(auth, email, password);
    };
  
    const logout = () => {
      return signOut(auth);
    };
  


    const googleSignIn = async () => {
        const provider = new GoogleAuthProvider();
        try {
          await signInWithPopup(auth, provider); // Use redirect instead of popup
          // console.log("User signed in:", result.user);
          if (window.opener) {
            window.close();
          }
        } catch (error) {
          console.error("Google sign-in error:", error.message);
        }
      };
  
    if (loading) {
      return (
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
          <div className="text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-muted">Loading, please wait...</p>
          </div>
        </div>
      );
    }
  
    return (
      <AuthContext.Provider value={{ currentUser, signupWithEmail, loginWithEmail, logout, googleSignIn }}>
        {children}
      </AuthContext.Provider>
    );
  }
  
