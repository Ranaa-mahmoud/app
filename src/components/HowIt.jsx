import React from "react";
import calender from "../assets/imges/landing-page/sec-6/calender.png";
import caricon from "../assets/imges/landing-page/sec-6/car-icon.png";
import location from "../assets/imges/landing-page/sec-6/location.png";
export default function HowIt() {
  return (
    <div className="row my-4 text-center">
      <div className="col-12">
        <div className="d-flex justify-content-center align-items-center">
          <div className="rounded-2 text-uppercase pop_btn px-3 py-2">
            popular rental deals
          </div>
        </div>

        <h2 className="pop-title text-capitalize my-3">
          most popular cars rental deals
        </h2>
      </div>
      <div className="col-12 col-md-6 col-lg-4 mb-4 ">
        <div className="card p-3 h-100 shadow-sm  ">
          <img
            src={calender}
            style={{ width: "6rem" }}
            alt="Calendar"
            className="img-fluid mb-3  mx-auto d-block"
          />
          <h5 className="card-title">Book Your Car</h5>
          <p className="card-text">
            Choose from a wide range of cars and book your perfect ride
          </p>
        </div>
      </div>
      <div className="col-12 col-md-6 col-lg-4 mb-4">
        <div className="card p-3 h-100 shadow-sm">
          <img
            src={caricon}
            style={{ width: "6rem" }}
            alt="Car Icon"
            className="img-fluid mb-3 mx-auto d-block"
          />
          <h5 className="card-title">Pick Up Your Car</h5>
          <p className="card-text">
            Conveniently pick up your car at the scheduled time and location
          </p>
        </div>
      </div>
      <div className="col-12 col-md-6 col-lg-4 mb-4">
        <div className="card p-3 h-100 shadow-sm">
          <img
            src={location}
            style={{ width: "6rem" }}
            alt="Location"
            className="img-fluid mb-3  mx-auto d-block"
          />
          <h5 className="card-title">Enjoy Your Trip</h5>
          <p className="card-text">
            Explore your destination with confidence and enjoy your trip
          </p>
        </div>
      </div>
    </div>
  );
}
