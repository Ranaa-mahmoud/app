import React from "react";
import ios from "/src/assets/imges/HeroSection/ios.png";
import android from "/src/assets/imges/HeroSection/andriod.png";
import photo from "/src/assets/imges/landing-page/sec-7/iPhone-14.png";
import bg from '/src/assets/imges/landing-page/sec-5/Vector.png';

export default function Contacts() {
  return (
    <section className="Contacts pt-5">
      <div className="container">
        <div className="row justify-content-center align-items-center g-5 text-center text-lg-start">

          {/* النص + الفورم مع الخلفية */}
          <div className="col-12 col-md-6 col-lg-4">
            <div
              className="rounded-4"
              style={{
                backgroundImage: `url(${bg})`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                
                
                
              }}
            >
              <h2 className="fs-1 fw-medium mb-3 ">
                Download Rentcars App for{" "}
                <span className="text-primary fw-bold">FREE</span>
              </h2>
              <p className="mb-3">For faster, easier booking and exclusive deals.</p>
              <button className="btn p-0 border-0 m-3">
                <img src={android} alt="App Store" />
              </button>
              <button className="btn p-0 border-0">
                <img src={ios} alt="Apple" />
              </button>

              <div className="d-flex flex-column gap-3 flex-wrap justify-content-center align-items-center justify-content-md-start align-items-md-start">
                <input
                  type="text"
                  placeholder="Name"
                  className="form-control py-2 px-3 rounded-5 mb-3"
                  style={{ width: "70%", backgroundColor: "#cedcff" }}
                />
                <input
                  type="number"
                  placeholder="PhoneNumber"
                  className="form-control py-2 px-3 rounded-5 mb-3"
                  style={{ width: "70%", backgroundColor: "#cedcff" }}
                />
                <input
                  type="text"
                  placeholder="Email"
                  className="form-control py-2 px-3 rounded-5 mb-3"
                  style={{ width: "70%", backgroundColor: "#cedcff" }}
                />
              </div>
           
            </div>
          </div>

          <div className="col-md-6 d-none d-lg-flex align-items-end justify-content-center">
            <img src={photo} style={{ width: "80%" }} />
          </div>

        </div>
      </div>
    </section>
  );
}