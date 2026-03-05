import React from "react";
import car from "/src/assets/imges/HeroSection/car 1.png";
import ios from "/src/assets/imges//HeroSection/ios.png";
import android from "/src/assets/imges/HeroSection/andriod.png";
import Hero from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <div className="row mb-5   ">
     <div className="col-md-8 col-12 order-1 order-md-2 text-center mb-3 mb-md-0 p-0"  style={{ minHeight: "100vh" }}>
        <div className={Hero.image}>
          <img src={car} alt="Car" className={Hero.car} />
        </div>
      </div>
      <div className="col-md-4 col-12 order-2 order-md-1 text-center text-md-start ">
        <div className={` ${Hero.text} text-center`}>
          <h1>
            Find, book and rent a car{" "}
            <span className=" text-primary fw-bold">Easily</span>
          </h1>
          <p className=" px-5">
            Get a car wherever and whenever you need it with your IOS and
            Android device.
          </p>

          <button className="btn p-0 border-0  m-3">
            <img src={android} alt="App Store" />
          </button>
          <button className="btn p-0 border-0">
            <img src={ios} alt="Apple" />
          </button>
        </div>
      </div>
     
    </div>
  );
}
