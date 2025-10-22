import React, { use } from "react";
import { Link, NavLink } from "react-router";
import userIcon from "../assets/user.png";
import { AuthContext } from "../provider/AuthContext";

const Navbar = () => {
  const { user, logOut } = use(AuthContext);

  const handleLogout = () => {
    logOut()
      .then(() => {
        console.log("logout Success");
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <div className="flex justify-between items-center">
      <div className="">{user && user.email}</div>{" "}
      <div className="nav flex gap-5 text-accent">
        <NavLink to={"/"}>Home</NavLink>
        <NavLink to={"/about"}>About</NavLink>
        <NavLink to={"/career"}>Career</NavLink>
      </div>
      <div className="login flex justify-center items-center gap-5">
        <img
          className="w-12 h-12 object-cover rounded-full"
          src={`${user ? user.photoURL : userIcon}`}
          alt=""
        />
        {user ? (
          <button onClick={handleLogout} className="btn btn-primary px-5">
            Logout
          </button>
        ) : (
          <Link to={"/auth/login"} className="btn btn-primary px-5">
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
