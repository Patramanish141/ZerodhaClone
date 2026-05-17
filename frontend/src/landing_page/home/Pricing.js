import React from "react";

function Pricing() {
  return (
    <div className="container  p-5">
      <div className="row p-5">
        <div className="col-6">
          <h3 className="text-muted mb-3">Unbeatable pricing</h3>
          <p className="text-muted fs-5">
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <a href="" style={{ textDecoration: "none" }}>
            See pricing <i class="fa-solid fa-right-long"></i>
          </a>
        </div>
        <div className="col-6">
          <div className="row" style={{ width: "160%" }}>
            <div className="col-2 mr-4">
              <img src="media/images/pricing0.svg" />
              <p className="text-muted">Free account opening</p>
            </div>
            <div className="col-2 mx-4">
              <img src="media/images/pricing0.svg" />
              <p className="text-muted">
                {" "}
                Free equity delivery and direct mutual funds
              </p>
            </div>
            <div className="col-2 ml-4">
              <img src="media/images/intradayTrades.svg" />
              <p className="text-muted"> Intraday and F&O</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
