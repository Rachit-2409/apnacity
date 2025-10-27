import React, { useEffect, useState } from "react";
import Logo from "../../assets/Logo.png";
import { NavLink } from "react-router-dom";
import { FaUserPen } from "react-icons/fa6";
import { RiLoginBoxFill } from "react-icons/ri";

const Header = () => {
  const [headerbg, setheaderbg] = useState(false);

  useEffect(() => {
    const scrollHandlerHeader = () => {
      const scrollVal = window.scrollY;
      if (scrollVal > 50) {
        setheaderbg(false);
      } else {
        setheaderbg(true);
      }
      console.log(scrollVal);
    };
    window.addEventListener("scroll", scrollHandlerHeader);

    return () => {
      window.removeEventListener("scroll", scrollHandlerHeader);
    };
  }, []);

  return (
    <header
      className={`p-4  fixed top-0 left-0 right-0 z-50 px-6 lg:px-12 ${
        headerbg
          ? ""
          : "backdrop-blur-2xl bg-[rgba(255,255,255, 0.5)] shadow-sm"
      }`}
    >
      <div className="container mx-auto flex items-center justify-around">
        <img src={Logo} alt="Company Logo" className="w-[150px]" />

        <nav className="hidden md:block">
          <ul className="flex gap-8">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "text-primary-blue " : "text-gray-700"
              }
            >
              Home
            </NavLink>
            <NavLink
              to="services"
              className={({ isActive }) =>
                isActive ? "text-primary-blue" : "text-gray-700"
              }
            >
              Services
            </NavLink>
            <NavLink
              to="ecart"
              className={({ isActive }) =>
                isActive ? "text-primary-blue" : "text-gray-700"
              }
            >
              E-Cart
            </NavLink>
            <NavLink
              to="enquiry"
              className={({ isActive }) =>
                isActive ? "text-primary-blue" : "text-gray-700"
              }
            >
              Enquiry
            </NavLink>
            <NavLink
              to="career"
              className={({ isActive }) =>
                isActive ? "text-primary-blue" : "text-gray-700"
              }
            >
              Career
            </NavLink>
            <NavLink
              to="support"
              className={({ isActive }) =>
                isActive ? "text-primary-blue" : "text-gray-700"
              }
            >
              Support
            </NavLink>
          </ul>
        </nav>
              <div className="flex gap-2"> <NavLink to="register">
          <button className="flex items-center gap-4 text-md">
            Register <FaUserPen />
          </button>
        </NavLink>
        <NavLink to="register">
          <button className="flex items-center gap-4 text-md">
            Login <RiLoginBoxFill />
          </button>
        </NavLink>

              </div>
       

      </div>
    </header>
  );
};

export default Header;
