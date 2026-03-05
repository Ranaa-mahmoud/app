import React, { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar/SearchBar";
import axios from "axios";
import car1 from "../assets/imges/card/car1.png";
import car2 from "../assets/imges/card/car2.png";
import car3 from "../assets/imges/card/car3.png";
import star from "../assets/imges/card/star.png";
import user from "../assets/imges/card/user.png";
import frame from "../assets/imges/card/frame.png";
import d from "../assets/imges/card/d8wxke_2_.png";
import arrow from "../assets/imges/card/arrow-right.png";
const carImages = [car1, car2, car3];

export default function RenralDeals() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getProducts = async () => {
    try {
      const response = await axios.get("https://myfakeapi.com/api/cars/");
      const firstFour = response.data.cars.slice(0, 4);
      setCars(firstFour);
    } catch (err) {
      setError("Failed to fetch cars");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  if (loading) return <h3 className="text-center mt-5">Loading...</h3>;
  if (error) return <h3 className="text-center text-danger">{error}</h3>;

  return (
    <section id="#">
      <div className="container">
        <div className="row mb-4">
          <div className="col-12">
            <SearchBar />
          </div>
        </div>

        <div className="row justify-content-center">
          {cars.map((car) => (
            <div
              className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4"
              key={car.id}
            >
              <div className="card p-3 h-100 shadow-sm">
                <img
                  src={carImages[cars.indexOf(car) % carImages.length]}
                  alt={car.car}
                  className="card-img-top mb-3"
                  style={{ objectFit: "cover", height: "120px", width: "100%" }}
                />
                <h5 className="fs-5">{car.car}</h5>

                <div className="d-flex align-items-center mb-2 gap-2">
                  <img src={star} alt="review" />
                  <small className="text-muted">(1345 reviews)</small>
                </div>

                <div className="d-flex justify-content-between mb-2">
                  <div className="d-flex flex-column">
                    <p className="d-flex align-items-center mb-1 gap-1">
                      <img src={user} alt="user" />
                      <small className="text-muted">2 Passanger</small>
                    </p>
                    <p className="d-flex align-items-center mb-0 gap-1">
                      <i className="fa-solid fa-calendar-days"></i>
                      <small className="text-muted">{car.car_model_year}</small>
                    </p>
                  </div>

                  <div className="d-flex flex-column">
                    <p className="d-flex align-items-center mb-1 gap-1">
                      <img src={d} className="w-10" alt="ac" />
                      <small className="text-muted">Air conditioning</small>
                    </p>
                    <p className="d-flex align-items-center mb-0 gap-1">
                      <img src={frame} alt="frame" />
                      <small className="text-muted">Automatic</small>
                    </p>
                  </div>
                </div>

                <hr />

                <div className="d-flex justify-content-between align-items-center mb-2">
                  <p className="text-muted mb-0">Price</p>
                  <div className="d-flex align-items-baseline">
                    <h6 className="mb-0">{car.price}</h6>
                    <small className="text-muted ms-1">/day</small>
                  </div>
                </div>

                <button type="button" className="btn btn-primary w-100">
                  <a
                    className="text-white text-decoration-none d-flex align-items-center justify-content-center"
                    href="/home/all-vehicles/4"
                  >
                    View details
                    <img src={arrow} alt="arrowRight" className="ms-2" />
                  </a>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="row my-5">
        <div className="col-12">
          <div className="d-flex justify-content-center align-items-center">
            <a href="/src/pages/ProductsApi.jsx">
              <button
                type="button"
                className="btn btn-outline-secondary _show_all_iny2y_2"
              >
                {" "}
                Show all vehicles{" "}
                <i className="px-2 fas fa-long-arrow-alt-right"></i>
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
