import { BsCart3 } from "react-icons/bs";
import { FaRegHeart } from "react-icons/fa6";
import { Link, NavLink } from "react-router-dom";
import { FaRegUser } from "react-icons/fa";
import { useState } from "react";
import AuthModal from "../AuthModal/AuthModal";
import { useApp } from "../../context/AppContext";

export default function Navbar() {
  const [showAuth, setShowAuth] = useState(false);
  const { cartCount, wishlistCount } = useApp();

  return (
    <>
      <nav className="absolute top-0 left-0 w-full flex items-center justify-between my-7 px-10 py-6 z-10">
        <div className="flex items-center gap-2">
          <img
            src="./assets/images/1115b5a5af74e3b13f30cc297006e67e239e1ccb.png"
            alt="logo"
            className="w-15 h-15"
          />
        </div>

        <ul className="flex gap-8 text-gray-400 font-medium">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `relative pb-1 transition-all duration-300 ease-in-out 
              ${
                isActive
                  ? "text-white after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-red-500 after:rounded-full after:transition-all after:duration-300"
                  : "text-gray-400 hover:text-gray-200"
              }`
              }
            >
              HOME
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `relative pb-1 transition-all duration-300 ease-in-out 
              ${
                isActive
                  ? "text-white after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-red-500 after:rounded-full after:transition-all after:duration-300"
                  : "text-gray-400 hover:text-gray-200"
              }`
              }
            >
              ABOUT
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/shop"
              className={({ isActive }) =>
                `relative pb-1 transition-all duration-300 ease-in-out 
              ${
                isActive
                  ? "text-white after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-red-500 after:rounded-full after:transition-all after:duration-300"
                  : "text-gray-400 hover:text-gray-200"
              }`
              }
            >
              SHOP
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `relative pb-1 transition-all duration-300 ease-in-out 
              ${
                isActive
                  ? "text-white after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-red-500 after:rounded-full after:transition-all after:duration-300"
                  : "text-gray-400 hover:text-gray-200"
              }`
              }
            >
              CONTACT
            </NavLink>
          </li>
        </ul>

        <div className="flex gap-3.5">
          <Link to={"/cart"}>
            <div className="relative group">
              <div className="p-2 rounded-full transition-all duration-300 group-hover:bg-red-600">
                <BsCart3 className="text-white w-6 h-6 cursor-pointer" />
              </div>
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            </div>
          </Link>
          <Link to={"/wishList"}>
            {" "}
            <div className="relative group">
              <div className="p-2 rounded-full transition-all duration-300 group-hover:bg-red-600">
                <FaRegHeart className="text-white w-6 h-6 cursor-pointer" />
              </div>
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {wishlistCount}
              </span>
            </div>
          </Link>
          <div className="relative group">
            <div className="p-2 rounded-full transition-all duration-300 group-hover:bg-red-600">
              <FaRegUser
                onClick={() => setShowAuth(true)}
                className="text-white w-6 h-6 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </nav>

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </>
  );
}
