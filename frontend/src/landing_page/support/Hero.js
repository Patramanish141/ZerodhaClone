import React from "react";

function Hero() {
  return (
    <section className="container-fluid supportHero">
      <div className="supportWrapper p-5 mt-5">
        <h4>Support Portal</h4>
        <a href="">Track Tickets</a>
      </div>
      <div className="row px-5 mx-5 mb-5">
        <div className="col p-5 mx-5 mb-5">
          <p className="fs-3">
            Search for an answer or browse help topics to create a ticket
          </p>
          <input
            className="mb-3"
            placeholder="Eg: how do i activate F&O, why is my order getting rejected..."
          />
          <br />
          <a href="">Track account opening</a>&nbsp;&nbsp;
          <a href="">Track segment activation</a>&nbsp;&nbsp;
          <a href="">Intraday margins</a>&nbsp;&nbsp;
          <a href="">Kite user manual</a>
        </div>
        <div className="col p-5 mx-5 mb-5">
          <p className="fs-3">Featured</p>
          <ol>
            <li>
              <a href="">Current Takeovers and Delisting - January 2024</a>
            </li>

            <li className="mt-2">
              <a href="">Latest intraday leverages - MIS & CO</a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
