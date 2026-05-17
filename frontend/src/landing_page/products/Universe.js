import React from "react";

function Universe() {
  return (
    <div className="container mt-5 text-center">
      <h2 className="text-muted fs-3">The Zerodha Universe</h2>
      <p className="text-muted mt-4 fs-6">
        Extend your trading and investment experience even further with our
        partner platforms
      </p>
      <div className="row universe">
        <div className="col-4">
          <div className="row universe-boxes">
            <img src="media/images/zerodhaFundhouse.png" />
            <p>
              our asset management venture that is creating simple and
              transparent index funds to help you save for your goals
            </p>
          </div>
          <div className="row universe-boxes">
            <img src="media/images/streakLogo.png" />
            <p>
              Systematic trading platform that allows you to create and backtest
              strategies without coding.
            </p>
          </div>
        </div>
        <div className="col-4">
          <div className="row universe-boxes">
            <img src="media/images/sensibullLogo.svg" />
            <p>
              Options trading platform that lets you create strategies, analyze
              positions, and examine data points like open interest, FII/DII,
              and more.
            </p>
          </div>
          <div className="row universe-boxes">
            <img src="media/images/smallcaseLogo.png" />
            <p>
              Thematic investing platform that helps you invest in diversified
              baskets of stocks on ETFs.
            </p>
          </div>
        </div>
        <div className="col-4">
          <div className="row universe-boxes">
            <img src="media/images/tijoriLogo.png" />
            <p>
              Investment research platform that offers detailed insights on
              stocks, sectors, supply chains, and more.
            </p>
          </div>
          <div className="row universe-boxes">
            <img src="media/images/dittoLogo.png" />
            <p>
              Personalized advice on life and health insurance. No spam and no
              mis-selling.
            </p>
          </div>
        </div>
      </div>
      <button
        className="btn btn-primary fs-5 p-2 mb-5"
        style={{ width: "17%", margin: "0 auto" }}
      >
        Sign up for free
      </button>
    </div>
  );
}

export default Universe;
