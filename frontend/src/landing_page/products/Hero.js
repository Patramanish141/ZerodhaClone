import React from "react";

function Hero() {
  return (
    <div className="container p-5 border-bottom">
      <div className="row p-5 text-center text-muted">
        <h2>Zerodha Products</h2>
        <p className="fs-4">Sleek, modern, and intuitive trading platforms</p>
        <p className="fs-5">
          Check out our{" "}
          <a href="" style={{ textDecoration: "none" }}>
            investment offerings →
          </a>
        </p>
      </div>
    </div>
  );
}

export default Hero;
