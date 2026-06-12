import React, { useEffect, useState } from "react";
import "./Navbar.css";
import menu_icon from "../../assets/menu-icon.png";

import logo from "../../assets/logo.png";
import { Link } from "react-scroll";

export default function Navbar() {
  const [sticky, setSticky] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      window.scrollY > 50 ? setSticky(true) : setSticky(false);
    });
  }, []);

  const toggleMenu = () => {
    mobileMenu ? setMobileMenu(false) : setMobileMenu(true);
  };

  return (
    <nav className={`container ${sticky ? "dark-nav" : ""}`}>
      <img src={logo} alt="" className="logo" />
      <ul className={mobileMenu ? "" : "hide-mobile-menu"}>
        <li>
          <Link
            to="hero"
            smooth={true}
            spy={true}
            activeClass="active"
            offset={0}
            duration={500}
            onClick={toggleMenu}
          >
            Home
          </Link>
        </li>
        <li>
          {" "}
          <Link
            to="program"
            smooth={true}
            spy={true}
            activeClass="active"
            offset={-260}
            duration={500}
            onClick={toggleMenu}
          >
            Program
          </Link>
        </li>
        <li>
          {" "}
          <Link
            to="about"
            smooth={true}
            spy={true}
            activeClass="active"
            offset={-150}
            duration={500}
            onClick={toggleMenu}
          >
            About us
          </Link>
        </li>
        <li>
          {" "}
          <Link
            to="campus"
            smooth={true}
            spy={true}
            activeClass="active"
            offset={-260}
            duration={500}
            onClick={toggleMenu}
          >
            Campus
          </Link>
        </li>
        <li>
          {" "}
          <Link
            to="testimonials"
            smooth={true}
            spy={true}
            activeClass="active"
            offset={-260}
            duration={500}
            onClick={toggleMenu}
          >
            Testimonials
          </Link>
        </li>
        <li>
          <Link
            to="contact"
            smooth={true}
            spy={true}
            activeClass="active"
            offset={-260}
            duration={500}
            className="btn"
            onClick={toggleMenu}
          >
            Contact Us
          </Link>
        </li>
      </ul>
      <img src={menu_icon} alt="" className="menu-icon" onClick={toggleMenu} />
    </nav>
  );
}
