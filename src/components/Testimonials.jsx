import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css"; 

import girl from "/src/assets/imges/landing-page/sec-6/girl.png";
import boy from "/src/assets/imges/landing-page/sec-6/Rectangle 8 (1).png";
import stars from "/src/assets/imges/card/star.png";

export default function Testimonials() {
  return (
    <section className="Testimonials">
      <div className="container">
        {/* Title */}
        <div className="text-center mb-4">
          <div className="rounded-3 text-uppercase pop_btn px-3 py-1 d-inline-block small">
            testimonials
          </div>
          <h2 className="pop-title text-capitalize mt-3">t
            what people say about us?
          </h2>
        </div>

        {/* Slider */}
        <Swiper
          spaceBetween={30}
          slidesPerView={1}           
          breakpoints={{
            768: { slidesPerView: 2 }, 
          }}
        >
          {/* Slide 1 */}
          <SwiperSlide>
            <div className="card border-0 shadow rounded-4 overflow-hidden h-100">
              <div className="row g-0 align-items-center">
                <div className="col-4">
                  <img
                    src={girl}
                    alt="testimonial"
                    className="img-fluid w-100"
                    style={{ height: "280px", objectFit: "cover" }}
                  />
                </div>
                <div className="col-8">
                  <div className="card-body p-3">
                    <h5 className="fw-bold mb-2">
                      5.0 <small className="text-muted fs-6">stars</small>
                    </h5>
                    <div className="d-flex mb-2">
                      <img src={stars} />
                      <img src={stars} />
                      <img src={stars} />
                      <img src={stars} />
                    </div>
                    <p className="text-muted small">
                      “I feel very secure when using caretall's services. Your customer care team is very enthusiastic and the driver is always on time.”
                    </p>
                    <h6 className="fw-bold mb-0">
                      Charlie Johnson
                      <small className="text-muted"> from New York</small>
                    </h6>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 2 */}
          <SwiperSlide>
            <div className="card border-0 shadow rounded-4 overflow-hidden h-100">
              <div className="row g-0 align-items-center">
                <div className="col-4">
                  <img
                    src={boy}
                    alt="testimonial"
                    className="img-fluid w-100"
                    style={{ height: "280px", objectFit: "cover" }}
                  />
                </div>
                <div className="col-8">
                  <div className="card-body p-3">
                    <h5 className="fw-bold mb-2">
                      5.0 <small className="text-muted fs-6">stars</small>
                    </h5>
                    <div className="d-flex mb-2">
                      <img src={stars} />
                      <img src={stars} />
                      <img src={stars} />
                      <img src={stars} />
                    </div>
                    <p className="text-muted small">
                      “I feel very secure when using caretall's services. Your customer care team is very enthusiastic and the driver is always on time.”
                    </p>
                    <h6 className="fw-bold mb-0">
                      Charlie Johnson
                      <small className="text-muted"> from New York</small>
                    </h6>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

        </Swiper>
      </div>
    </section>
  );
}