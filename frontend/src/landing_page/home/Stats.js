import React from "react";

function Stats() {
  return (
    <div className="container">
      <div className="row p-5">
        <div className="col-6 p-5">
          <h3 style={{ opacity: "0.9" }} className="mb-5">
            Trust with confidence
          </h3>
          <h5 style={{ opacity: "0.9" }} className="mb-3">
            Customer-first always
          </h5>
          <p style={{ opacity: "0.8" }} className="fs-5">
            That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores
            of equity investments, making us India’s largest broker;
            contributing to 15% of daily retail exchange volumes in India.
          </p>
          <h5 style={{ opacity: "0.9" }} className="mb-3">
            No spam or gimmicks
          </h5>
          <p style={{ opacity: "0.8" }} className="fs-5">
            No gimmicks, spam, "gamification", or annoying push notifications.
            High quality apps that you use at your pace, the way you like. Our
            philosophies.
          </p>
          <h5 style={{ opacity: "0.9" }} className="mb-3">
            The Zerodha universe
          </h5>
          <p style={{ opacity: "0.8" }} className="fs-5">
            Not just an app, but a whole ecosystem. Our investments in 30+
            fintech startups offer you tailored services specific to your needs.
          </p>
          <h5 style={{ opacity: "0.9" }} className="mb-3">
            Do better with money
          </h5>
          <p style={{ opacity: "0.8" }} className="fs-5">
            With initiatives like Nudge and Kill Switch, we don't just
            facilitate transactions, but actively help you do better with your
            money.
          </p>
        </div>
        <div className="col-6 p-5">
          <img src="media/images/ecosystem.png" style={{ width: "95%" }} />
          <div className="text-center p-5">
            <a href="" style={{ textDecoration: "none" }}>
              Explore our products <i class="fa-solid fa-right-long"></i>
            </a>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            <a href="" style={{ textDecoration: "none" }}>
              Try kite demo <i class="fa-solid fa-right-long"></i>
            </a>
          </div>
        </div>
        <div className="text-center">
          <img src="media/images/pressLogos.png" />
        </div>
      </div>
    </div>
  );
}

export default Stats;
