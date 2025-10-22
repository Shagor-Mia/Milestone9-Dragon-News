import React, { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { app } from "../firebase/firebase.config";
import {
  getAuth,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  signInWithEmailAndPassword,
} from "firebase/auth";

const auth = getAuth(app);
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  console.log(user);

  // registering
  const createUser = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  // SignIn
  const logIn = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  // Signout
  const logOut = () => {
    return signOut(auth);
  };

  // userObserver(show saved data)
  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => {
      unSubscribe();
    };
  }, []);

  const data = {
    user,
    setUser,
    createUser,
    logIn,
    logOut,
  };

  return <AuthContext value={data}>{children}</AuthContext>;
};

export default AuthProvider;
