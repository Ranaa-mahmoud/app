import React from "react";

export default function SearchBar() {
  return (
    <div className="container">
      <div className="row my-4 justify-content-center">
        <div className="col-12 col-md-10 col-lg-8">
          <div className="input-group">
            <span className="input-group-text">
              <i className="fa-solid fa-location-dot"></i>
            </span>

            <input
              type="text"
              className="form-control"
              placeholder="Search By Name"
            />

            <button className="btn btn-primary" type="button">
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="row my-4 text-center">
        <div className="col-12">
          <div className="d-flex justify-content-center">
            <div className="rounded-2 text-uppercase pop_btn px-3 py-2">
              popular rental deals
            </div>
          </div>

          <h2 className="pop-title text-capitalize my-3">
            most popular cars rental deals
          </h2>
        </div>
      </div>
    </div>
  );
}
