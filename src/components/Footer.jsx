import React from "react";
import logo from "/src/assets/imges/nav/logo.png";

export default function Footer() {
  return (
    <section
      className="footer py-5 text-white"
      style={{
        backgroundColor: "#051c34",
        paddingLeft: "5rem ",
        paddingRight: "5rem",
      }}
    >
      <div className="container">
        <div className="row justify-content-center align-items-start">
          {/* العمود الأول - Logo وبيانات التواصل */}
          <div className="col-12 col-md-6 col-lg-4 mb-4 text-center text-lg-start">
            <a className="navbar-brand" href="/home">
              <img src={logo} alt="logo" className="mb-4" />
            </a>
            <div className="mb-3">
              <i className="fa-solid fa-location-dot me-2 fs-5"></i>
              25566 Hc 1, Glenallen,
              <br />
              Alaska, 99588, USA
            </div>
            <div className="mb-3">
              <i className="fas fa-phone me-2 fs-5"></i> +603 4784 273 12
            </div>
            <div className="mb-3">
              <i className="fas fa-envelope me-2 fs-5"></i> rentcars@gmail.com
            </div>
          </div>

          {/* العمود الثاني - Our Products */}
          <div className="col-6 col-md-3 col-lg-2 mb-4 text-center text-lg-start">
            <h6 className="mb-3">Our Products</h6>
            <ul className="nav flex-column">
              <li className="nav-item">
                <a className="nav-link text-white text-capitalize">Carrers</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white text-capitalize">Cars</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white text-capitalize">Packages</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white text-capitalize">Features</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white text-capitalize">Priceline</a>
              </li>
            </ul>
          </div>

          {/* العمود الثالث - About Rent Cars */}
          <div className="col-6 col-md-3 col-lg-2 mb-4 text-center text-lg-start">
            <h6 className="mb-3">About Rent Cars</h6>
            <ul className="nav flex-column">
              <li className="nav-item">
                <a className="nav-link text-white text-capitalize">
                  Why Choose Us
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white text-capitalize">Our Story</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white text-capitalize">
                  Investor Relations
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white text-capitalize">
                  Press Center
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white text-capitalize">Advertise</a>
              </li>
            </ul>
          </div>

          {/* العمود الرابع - Resources */}
          <div className="col-6 col-md-3 col-lg-2 mb-4 text-center text-lg-start">
            <h6 className="mb-3">Resources</h6>
            <ul className="nav flex-column">
              <li className="nav-item">
                <a className="nav-link text-white text-capitalize">Download</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white text-capitalize">Help</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white text-capitalize">Center</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white text-capitalize">Guides</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white text-capitalize">Partner</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white text-capitalize">Network</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white text-capitalize">Cruises</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white text-capitalize">Developer</a>
              </li>
            </ul>
          </div>

          {/* العمود الخامس - Follow Us */}
          <div className="col-12 col-md-6 col-lg-2 mb-4 text-center text-lg-start">
            <h6 className="mb-3">Follow Us</h6>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="me-3 text-white"
            >
              <i className="fab fa-instagram fa-2x"></i>
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="me-3 text-white"
            >
              <i className="fab fa-facebook fa-2x"></i>
            </a>
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white"
            >
              <i className="fab fa-whatsapp fa-2x"></i>
            </a>
          </div>
        </div>
      </div>   
      <div className="row">
        <hr style={{padding: '0px 5rem', display: 'block', margin: 'auto'}}/>
        <p className="mt-md-5 mt-3 mb-4">Copyright 2023 ・ Rentcars, All Rights Reserved</p>
      </div>   
        

    </section>
  );
}
