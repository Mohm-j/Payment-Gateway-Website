import { Menu, X } from "lucide-react";
import { navLinks } from "../data/data";
import { useState } from "react";
import NavLinks from "./NavLinks";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 z-40 w-full bg-white py-2 shadow-sm">
      <div className="relative container flex items-center justify-between">
        {/* logo */}
        <a href="#">
          <img src="/images/Logo.png" alt="logo" />
        </a>

        {/* mobile menu */}
        <ul className={`navbar ${isOpen ? "active" : ""}`}>
          {navLinks.map((link) => (
            <NavLinks key={link.id} {...link} />
          ))}
          <a href="#download-app" className="primary-btn">
            Download App
          </a>
        </ul>

        {/* lg menu */}
        <ul className="hidden gap-10 md:flex">
          {navLinks.map((link) => (
            <NavLinks key={link.id} {...link} />
          ))}
        </ul>

        <button
          className="md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
        <a href="#download-app" className="primary-btn hidden md:block">
          Download App
        </a>
      </div>
    </header>
  );
};

export default Header;
