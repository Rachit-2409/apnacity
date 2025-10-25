import React, { useEffect, useState } from "react";
import Logo from "../../assets/Logo.png";

import { FaUserPen } from "react-icons/fa6";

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
      console.log(scrollVal)
    };
    window.addEventListener("scroll", scrollHandlerHeader);

    return ()=>{window.removeEventListener('scroll', scrollHandlerHeader)}
  }, []);

  return (
    <header
      className={`p-4  fixed top-0 left-0 right-0 z-50 ${
        headerbg
          ? ""
          : "backdrop-blur-2xl bg-[rgba(255,255,255, 0.5)] shadow-sm"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between">
        <img src={Logo} alt="Company Logo" className="w-[150px]" />

        <nav className="hidden md:block">
          <ul className="flex gap-8">
            <li className="cursor-pointer hover:text-blue-600 transition-colors font-ubuntu">
              Home
            </li>
            <li className="cursor-pointer hover:text-blue-600 transition-colors font-ubuntu">
              Services
            </li>
            <li className="cursor-pointer hover:text-blue-600 transition-colors font-ubuntu">
              E-cart
            </li>
            <li className="cursor-pointer hover:text-blue-600 transition-colors font-ubuntu">
              Enquiry
            </li>
            <li className="cursor-pointer hover:text-blue-600 transition-colors font-ubuntu">
              Career
            </li>
            <li className="cursor-pointer hover:text-blue-600 transition-colors font-ubuntu">
              Support
            </li>
          </ul>
        </nav>

        <button className="flex items-center gap-4 text-lg">Register <FaUserPen/></button>
      </div>
    </header>
  );
};

export default Header;
