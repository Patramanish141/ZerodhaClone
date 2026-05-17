import React, { useState } from "react";

function Comparison() {
  const [activeTab, setActiveTab] = useState("equity");

  const equityData = [
    {
      category: "Brokerage",
      delivery: "Zero Brokerage",
      intraday: "0.03% or Rs. 20/executed order whichever is lower",
      futures: "0.03% or Rs. 20/executed order whichever is lower",
      options: "Flat Rs. 20 per executed order",
    },
    {
      category: "STT/CTT",
      delivery: "0.1% on buy & sell",
      intraday: "0.025% on the sell side",
      futures: "0.05% on the sell side",
      options: [
        "0.15% of the intrinsic value on options that are bought and exercised",
        "0.15% on sell side (on premium)",
      ],
    },
    {
      category: "Transaction charges",
      delivery: ["NSE: 0.00307%", "BSE: 0.00375%"],
      intraday: ["NSE: 0.00307%", "BSE: 0.00375%"],
      futures: ["NSE: 0.00183%", "BSE: 0"],
      options: ["NSE: 0.03553% (on premium)", "BSE: 0.0325% (on premium)"],
    },
    {
      category: "GST",
      delivery: "18% on (brokerage + SEBI charges + transaction charges)",
      intraday: "18% on (brokerage + SEBI charges + transaction charges)",
      futures: "18% on (brokerage + SEBI charges + transaction charges)",
      options: "18% on (brokerage + SEBI charges + transaction charges)",
    },
    {
      category: "SEBI charges",
      delivery: "₹10 / crore",
      intraday: "₹10 / crore",
      futures: "₹10 / crore",
      options: "₹10 / crore",
    },
    {
      category: "Stamp charges",
      delivery: "0.015% or ₹1500 / crore on buy side",
      intraday: "0.003% or ₹300 / crore on buy side",
      futures: "0.002% or ₹200 / crore on buy side",
      options: "0.003% or ₹300 / crore on buy side",
    },
  ];

  const currencyData = [
    {
      category: "Brokerage",
      futures: "0.03% or ₹ 20/executed order whichever is lower",
      options: "₹ 20/executed order",
    },
    {
      category: "STT/CTT",
      futures: "No STT",
      options: "No STT",
    },
    {
      category: "Transaction charges",
      futures: ["NSE: 0.00035%", "BSE: 0.00045%"],
      options: ["NSE: 0.0311%", "BSE: 0.001%"],
    },
    {
      category: "GST",
      futures: "18% on (brokerage + SEBI charges + transaction charges)",
      options: "18% on (brokerage + SEBI charges + transaction charges)",
    },
    {
      category: "SEBI charges",
      futures: "₹10 / crore",
      options: "₹10 / crore",
    },
    {
      category: "Stamp charges",
      futures: "0.0001% or ₹10 / crore on buy side",
      options: "0.0001% or ₹10 / crore on buy side",
    },
  ];

  const commodityData = [
    {
      category: "Brokerage",
      futures: "0.03% or Rs. 20/executed order whichever is lower",
      options: "₹ 20/executed order",
    },
    {
      category: "STT/CTT",
      futures: "0.01% on sell side (Non-Agri)",
      options: "0.05% on sell side",
    },
    {
      category: "Transaction charges",
      futures: ["MCX: 0.0021%", "NSE: 0.0001%"],
      options: ["MCX: 0.0418%", "NSE: 0.001%"],
    },
    {
      category: "GST",
      futures: "18% on (brokerage + SEBI charges + transaction charges)",
      options: "18% on (brokerage + SEBI charges + transaction charges)",
    },
    {
      category: "SEBI charges",
      futures: ["Agri:", "₹1 / crore", "Non-agri:", "₹10 / crore"],
      options: "₹10 / crore",
    },
    {
      category: "Stamp charges",
      futures: "0.002% or ₹200 / crore on buy side",
      options: "0.003% or ₹300 / crore on buy side",
    },
  ];

  const renderCell = (content) => {
    if (Array.isArray(content)) {
      return (
        <div>
          {content.map((item, index) => (
            <div key={index}>{item}</div>
          ))}
        </div>
      );
    }
    return content;
  };

  const getCurrentData = () => {
    switch (activeTab) {
      case "equity":
        return {
          data: equityData,
          columns: [
            "Equity delivery",
            "Equity intraday",
            "F&O - Futures",
            "F&O - Options",
          ],
        };
      case "currency":
        return {
          data: currencyData,
          columns: ["Currency futures", "Currency options"],
        };
      case "commodity":
        return {
          data: commodityData,
          columns: ["Commodity futures", "Commodity options"],
        };
      default:
        return {
          data: equityData,
          columns: [
            "Equity delivery",
            "Equity intraday",
            "F&O - Futures",
            "F&O - Options",
          ],
        };
    }
  };

  const { data, columns } = getCurrentData();

  return (
    <div className="container mt-5 p-5">
      {/* Tabs */}
      <div className="pricing-tabs">
        <button
          className={`tab-button ${activeTab === "equity" ? "active" : ""}`}
          onClick={() => setActiveTab("equity")}
        >
          Equity
        </button>
        <button
          className={`tab-button ${activeTab === "currency" ? "active" : ""}`}
          onClick={() => setActiveTab("currency")}
        >
          Currency
        </button>
        <button
          className={`tab-button ${activeTab === "commodity" ? "active" : ""}`}
          onClick={() => setActiveTab("commodity")}
        >
          Commodity
        </button>
      </div>

      {/* Table */}
      <div className="pricing-table-container">
        <table className="pricing-table">
          <thead>
            <tr>
              <th></th>
              {columns.map((col, index) => (
                <th key={index}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={index}>
                <td className="category-cell">{row.category}</td>
                {activeTab === "equity" ? (
                  <>
                    <td>{renderCell(row.delivery)}</td>
                    <td>{renderCell(row.intraday)}</td>
                    <td>{renderCell(row.futures)}</td>
                    <td>{renderCell(row.options)}</td>
                  </>
                ) : (
                  <>
                    <td>{renderCell(row.futures)}</td>
                    <td>{renderCell(row.options)}</td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-center mt-4 text-muted fs-5">
        <a href="#" className="text-primary text-decoration-none">
          Calculate your costs upfront
        </a>{" "}
        using our brokerage calculator
      </p>
    </div>
  );
}

export default Comparison;
