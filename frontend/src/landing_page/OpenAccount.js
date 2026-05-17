import React from "react";

function OpenAccount() {
  return (
    <div className="container mt-3 mb-3">
      <div className="row p-5">
        <h3 className="mt-5 text-center mb-3 text-muted">
          Open a Zerodha account
        </h3>
        <p className="text-center mb-3">
          Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
          F&O trades.
        </p>
        <button
          className="btn btn-primary fs-5 p-2 mt-3"
          style={{ width: "17%", margin: "0 auto" }}
          onClick={() =>
            (window.location.href = `${process.env.REACT_APP_FRONTEND_URL}/signup`)
          }
        >
          Sign up for free
        </button>
      </div>
    </div>
  );
}

export default OpenAccount;
