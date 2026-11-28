import React, { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { assets } from "../assets/assets/frontend_assets/assets";
import { ShopContext } from "../context/ShopContext";

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const { setShowSearch, getCartCount, navigate } = useContext(ShopContext);

  return (
    <>
      <div className="flex items-center justify-between py-5 px-10 font-medium">
        {/* Logo */}
        <Link to="/">
          <img src={assets.logo} alt="logo" className="w-36" />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden sm:flex gap-10">
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `pb-1 ${isActive ? "border-b-2 border-black" : ""
                }`
              }
            >
              HOME
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/collection"
              className={({ isActive }) =>
                `pb-1 ${isActive ? "border-b-2 border-black" : ""
                }`
              }
            >
              COLLECTION
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `pb-1 ${isActive ? "border-b-2 border-black" : ""
                }`
              }
            >
              ABOUT
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `pb-1 ${isActive ? "border-b-2 border-black" : ""
                }`
              }
            >
              CONTACT
            </NavLink>
          </li>
        </ul>

        {/* Right Icons */}
        <div className="flex items-center gap-6">
          {/* Search */}
          <img
            onClick={() => {
              setShowSearch(true);
              navigate('/collection');
            }}
            src={assets.search_icon}
            alt="search"
            className="w-5 cursor-pointer"
          />

          {/* Cart */}
          <Link to="/cart" className="relative cursor-pointer">
            <img
              src={assets.cart_icon}
              alt="cart"
              className="w-7"
            />

            {/* Cart Count */}
            <span className="absolute -right-2 -bottom-2 w-5 h-5 bg-black text-white rounded-full text-[10px] flex items-center justify-center">
              {getCartCount()}
            </span>
          </Link>

          {/* Profile */}
          <div className="relative group">
            <img
              src={assets.profile_icon}
              alt="profile"
              className="w-7 cursor-pointer"
            />

            {/* Dropdown */}
            <div className="absolute right-0 top-full hidden group-hover:block pt-3 z-20">
              <div className="flex flex-col gap-2 w-40 py-3 px-5 bg-slate-100 text-gray-600 rounded shadow-lg">
                <p className="cursor-pointer hover:text-black">
                  My Profile
                </p>

                <p onClick={() => navigate('/order')} className="cursor-pointer hover:text-black">
                  Orders
                </p>

                <p className="cursor-pointer hover:text-black">
                  Logout
                </p>
              </div>
            </div>
          </div>

          {/* Mobile Menu Icon */}
          <img
            onClick={() => setVisible(true)}
            src={assets.menu_icon}
            alt="menu"
            className="w-5 cursor-pointer sm:hidden"
          />
        </div>
      </div>

      {/* Overlay */}
      {visible && (
        <div
          onClick={() => setVisible(false)}
          className="fixed inset-0 bg-black/40 z-40"
        ></div>
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full bg-white z-50 transition-all duration-300 overflow-hidden ${visible ? "w-64" : "w-0"
          }`}
      >
        {/* Back Button */}
        <div
          onClick={() => setVisible(false)}
          className="flex items-center gap-4 p-5 cursor-pointer border-b"
        >
          <img
            src={assets.dropdown_icon}
            alt="back"
            className="h-4 rotate-180"
          />
          <p>Back</p>
        </div>

        {/* Mobile Links */}
        <div className="flex flex-col">
          <NavLink
            to="/"
            end
            onClick={() => setVisible(false)}
            className={({ isActive }) =>
              `py-3 pl-6 border-b ${isActive
                ? "bg-gray-100 font-semibold"
                : "text-black"
              }`
            }
          >
            HOME
          </NavLink>

          <NavLink
            to="/collection"
            onClick={() => setVisible(false)}
            className={({ isActive }) =>
              `py-3 pl-6 border-b ${isActive
                ? "bg-gray-100 font-semibold"
                : "text-black"
              }`
            }
          >
            COLLECTION
          </NavLink>

          <NavLink
            to="/about"
            onClick={() => setVisible(false)}
            className={({ isActive }) =>
              `py-3 pl-6 border-b ${isActive
                ? "bg-gray-100 font-semibold"
                : "text-black"
              }`
            }
          >
            ABOUT
          </NavLink>

          <NavLink
            to="/contact"
            onClick={() => setVisible(false)}
            className={({ isActive }) =>
              `py-3 pl-6 border-b ${isActive
                ? "bg-gray-100 font-semibold"
                : "text-black"
              }`
            }
          >
            CONTACT
          </NavLink>
        </div>
      </div>
    </>
  );
};

export default Navbar;
