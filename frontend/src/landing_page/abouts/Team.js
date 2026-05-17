import React from "react";

function Team() {
  return (
    <div className="container">
      <div className="row mb-5">
        <h3 className="text-center text-muted">People</h3>
      </div>
      <div className="row mt-5 p-3 text-muted" style={{ fontSize: "1.1em" }}>
        <div className="col p-3 text-center">
          <img
            src="media/images/nithinKamath.jpg"
            className="rounded-circle mb-3"
            style={{ width: "50%" }}
          />
          <h4>Nithin Kamath</h4>
          <p>Founder, CEO</p>
        </div>
        <div className="col p-3 my-4">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p>
            Connect on{" "}
            <a href="" style={{ textDecoration: "none" }}>
              Homepage
            </a>{" "}
            /{" "}
            <a href="" style={{ textDecoration: "none" }}>
              TradingQnA
            </a>{" "}
            /{" "}
            <a href="" style={{ textDecoration: "none" }}>
              Twitter
            </a>{" "}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
