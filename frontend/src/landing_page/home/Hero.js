import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5">
        <img
          src="media/images/homeHero.png"
          alt="Hero Image"
          className="mb-5"
        />
        <h1 className="mt-5 text-center mb-3">Invest in everything</h1>
        <p className="text-center mb-3">
          Online platform to invest in stocks, derivatives, mutual funds, ETFs,
          bonds, and more.
        </p>
        <button
          className="btn btn-primary fs-5 p-2"
          style={{ width: "17%", margin: "0 auto" }}
          onClick={() =>
            (window.location.href = "http://localhost:3000/signup")
          }
        >
          Sign up for free
        </button>
      </div>
    </div>
  );
}

export default Hero;
