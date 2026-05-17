//Pricing mentioned here
import React from "react";

function Hero() {
  return (
    <div className="container mt-5">
      <div className="mt-5 p-3">
        <h2 className="text-center mt-5 mb-2">Charges</h2>
        <p
          className="text-center text-muted mt-3 fs-5"
          style={{ opacity: "0.7" }}
        >
          List of all charges and taxes
        </p>
      </div>
      <div className="row p-5 pricing-hero">
        <div className="col">
          <img src="media/images/pricing0.svg" />
          <h2 className="text-center">Free equity delivery</h2>
          <p className="text-center fs-6 mt-3 text-muted">
            All equity delivery investments (NSE, BSE), are absolutely free — ₹
            0 brokerage.
          </p>
        </div>
        <div className="col">
          <img src="media/images/intradayTrades.svg" />
          <h2 className="text-center">Intraday and F&O trades</h2>
          <p className="text-center fs-6 mt-3 text-muted">
            Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades. Flat
            ₹20 on all option trades.
          </p>
        </div>
        <div className="col">
          <img src="media/images/pricing0.svg" />
          <h2 className="text-center">Free direct MF</h2>
          <p className="text-center fs-6 mt-3 text-muted">
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
