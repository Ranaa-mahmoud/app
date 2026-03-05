import React from "react";
import logo from "/src/assets/imges/nav/logo.png";

export default function Navbar() {
  return (
    <header className="px-5 py-4  position-fixed  w-100 z-1 ">
      <nav className="navbar navbar-expand-lg ">
        <div className="container-fluid">
          {/* Logo */}
          <a className="navbar-brand" href="/home">
            <img src={logo} alt="logo" />
          </a>

          {/* Toggler */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar Content */}
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            {/* Links */}
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fs-5 gap-4">
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Become a rental
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">
                  Rental deals
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">
                  How it works
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">
                  Why choose us
                </a>
              </li>
            </ul>

            {/* Buttons */}
            <form className="d-flex gap-3">
              <button
                className="btn btnbtn-outline-light fs-5 fw-normal"
                type="button"
              >
                Sign in
              </button>

              <button className="btn btn-primary fs-5 fw-normal" type="button">
                Sign up
              </button>
            </form>
          </div>
        </div>
      </nav>
    </header>
  );
}
