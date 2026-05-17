import React from "react";

import Footer from "../Footer";
import Navbar from "../Navbar";

import Hero from "./Hero";
import Comparison from "./Comparison";
import Charges from "./Charges";
import ChargesExplained from "./ChargesExplained";

function PricingPage() {
  return (
    <>
      <Hero />
      <Comparison />
      <Charges />
      <ChargesExplained />
    </>
  );
}

export default PricingPage;
