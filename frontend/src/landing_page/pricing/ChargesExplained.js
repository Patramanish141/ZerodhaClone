import React from "react";

function ChargesExplained() {
  return (
    <div className="container mt-5 mb-5">
      <h3 className="mb-4">Charges explained</h3>

      <div className="row">
        {/* Left Column */}
        <div className="col-md-6">
          {/* Securities/Commodities transaction tax */}
          <div className="charge-item mb-4">
            <h5>Securities/Commodities transaction tax</h5>
            <p>
              Tax by the government when transacting on the exchanges. Charged
              as above on both buy and sell sides when trading equity delivery.
              Charged only on selling side when trading intraday and on selling
              side of futures and options.
            </p>
            <p>
              When trading at Zerodha, STT/CTT can be a lot more than the
              brokerage we charge. Important to keep an eye.
            </p>
          </div>

          {/* Transaction/Turnover Charges */}
          <div className="charge-item mb-4">
            <h5>Transaction/Turnover Charges</h5>
            <p>
              Charged by exchanges (NSE, BSE, MCX) on the value of your
              transactions.
            </p>
            <p>
              BSE has revised transaction charges in NC, SS, Z and ZP groups to
              ₹10,000 per crore w.e.f 01.01.2016. (These are the new group
              codes, which are effective from 01.12.2022.)
            </p>
            <p>
              BSE has revised transaction charges in GC and ST groups to ₹10,000
              per crore of gross turnover.
            </p>
            <p>
              BSE has revised transaction charges for group X, B and other non
              exclusive scrip from ₹275 per crore to ₹10,000 per crore of
              turnover on flat rate basis w.e.f 01.01.2016.
            </p>
            <p>
              BSE has revised transaction charges for group M, MT, TS and XS
              groups to ₹275 per crore of gross turnover.
            </p>
          </div>

          {/* Call & trade */}
          <div className="charge-item mb-4">
            <h5>Call & trade</h5>
            <p>
              Additional charges of ₹50 per order for orders placed through a
              dealer at Zerodha including auto square off orders.
            </p>
          </div>

          {/* Stamp charges */}
          <div className="charge-item mb-4">
            <h5>Stamp charges</h5>
            <p>
              Stamp charges by the Government of India as per the Indian Stamp
              Act of 1899 for transactions across recognized stock exchanges,
              electronic and depositories.
            </p>
          </div>

          {/* NRI brokerage charges */}
          <div className="charge-item mb-4">
            <h5>NRI brokerage charges</h5>
            <ul>
              <li>
                ₹100 per order for PIS per executed order for equity and SGB
                (whichever is lower)
              </li>
              <li>
                Equity and currency: 0.5% or ₹100 per executed order for equity
                (whichever is lower)
              </li>
              <li>
                Equity + STCG tax savings account: International charges (MISC
                charges)
              </li>
            </ul>
          </div>

          {/* Account with debit balance */}
          <div className="charge-item mb-4">
            <h5>Account with debit balance</h5>
            <p>
              If the account is in debit balance, only order placed will be
              charged ₹40 per executed order instead of the standard charges.
            </p>
          </div>

          {/* Charges for Investor's Protection Fund Trust (IPFT) by NSE */}
          <div className="charge-item mb-4">
            <h5>Charges for Investor's Protection Fund Trust (IPFT) by NSE</h5>
            <ul>
              <li>Equity and futures: ₹10 per crore + GST</li>
              <li>
                Options: ₹50 per crore + GST (traded value direction value)
              </li>
              <li>
                Currency: ₹0.05 per lakh on NSSO + ₹0.05 per lakh on pair
                (non-NSSO) + GST on aggregate of notional value
              </li>
            </ul>
          </div>

          {/* Margin Trading Facility (MTF) */}
          <div className="charge-item mb-4">
            <h5>Margin Trading Facility (MTF)</h5>
            <p>
              Margin Trading Facility (MTF) allows you to buy stocks by paying a
              small amount (margin). The interest is deducted from CT daily
              until the MTF stocks are sold.
            </p>
            <ul>
              <li>
                MTF dividends: ₹10 + 18% GST/credited stock, computed daily to
                cover.
              </li>
              <li>
                MTF pledge charge: ₹15 + GST per pledge and unpledge incase
                sell, SIN.
              </li>
            </ul>
          </div>

          {/* Disclaimer */}
          <div className="charge-item mb-4">
            <p className="text-muted" style={{ fontSize: "0.85rem" }}>
              For Delivery based trades, a minimum of ₹0.25 will be charged per
              Scrapper Code. Clients who opt-in to receive physical contract
              notes will be charged ₹25 per contract note plus courier charges.
              Brokerage will not exceed the SEBI prescribed limit, which is 2.5%
              of the contract value (on each side i.e. buy and sell). All
              statutory and regulatory charges will be levied as actual.
              Brokerage is also charged if stocks, derivatives, currency and
              commodity trades are executed outside of Zerodha (e.g., shares
              acquired via IPOs, mutual funds, corporate bonds, other brokers,
              etc). All these charges apply to both online and offline trades.
              For offline trades, an additional convenience fee of ₹50 per order
              will be levied.
            </p>
          </div>
        </div>

        {/* Right Column */}
        <div className="col-md-6">
          {/* GST */}
          <div className="charge-item mb-4">
            <h5>GST</h5>
            <p>
              Tax levied by the government on the services rendered. 18% of
              (brokerage + SEBI charges + transaction charges).
            </p>
          </div>

          {/* SEBI Charges */}
          <div className="charge-item mb-4">
            <h5>SEBI Charges</h5>
            <p>
              Charged at ₹10 per crore + GST by Securities and Exchange Board of
              India for regulating the markets.
            </p>
          </div>

          {/* DP (Depository participant) charges */}
          <div className="charge-item mb-4">
            <h5>DP (Depository participant) charges</h5>
            <p>
              ₹15.25 per scrip (₹3.5 CDSL fee + ₹9.5 Zerodha fee + ₹2.25 GST) is
              charged on the holding value of the shares sold, irrespective of
              the quantity.
            </p>
            <p>
              Female demat account holders (as first holder) will enjoy a
              discount of ₹0.25 per transaction on the CDSL fee.
            </p>
            <p>
              Note: The DP charges will be levied by us even after all stocks
              are sold, to cover the administrative charges of ₹15.25 on the
              brokerage bill.
            </p>
          </div>

          {/* Pledging charges */}
          <div className="charge-item mb-4">
            <h5>Pledging charges</h5>
            <p>₹30 + GST per pledge/unpledge per ISIN.</p>
          </div>

          {/* AMC (Account maintenance charges) */}
          <div className="charge-item mb-4">
            <h5>AMC (Account maintenance charges)</h5>
            <p>
              For BSDA demat account: nil if holding value is less than
              ₹4,00,000. To learn more about BSDA, click here.
            </p>
            <p>
              For non-BSDA demat accounts: ₹300/year + 18% GST charged quarterly
              (90 days). To learn more about AMC click here.
            </p>
          </div>

          {/* Corporate action order charges */}
          <div className="charge-item mb-4">
            <h5>Corporate action order charges</h5>
            <p>
              ₹20 plus GST will be charged for OFS / buyback / takeover /
              delisting orders placed through Console.
            </p>
          </div>

          {/* Off-market transfer charges */}
          <div className="charge-item mb-4">
            <h5>Off-market transfer charges</h5>
            <p>₹25 per ISIN will be charged.</p>
          </div>

          {/* Physical CMR request */}
          <div className="charge-item mb-4">
            <h5>Physical CMR request</h5>
            <p>
              First CMR request is free. ₹20 + 18% GST per certificate, for each
              subsequent request.
            </p>
          </div>

          {/* Payment gateway charges */}
          <div className="charge-item mb-4">
            <h5>Payment gateway charges</h5>
            <p>₹9 + GST for trades on securities using UPI.</p>
          </div>

          {/* Delayed payment charges */}
          <div className="charge-item mb-4">
            <h5>Delayed payment charges</h5>
            <p>
              Interest is levied at 18% p.a or 0.05% per day on the debit
              balance in your trading account.
            </p>
          </div>

          {/* Trading using 3-in-1 account with block functionality */}
          <div className="charge-item mb-4">
            <h5>Trading using 3-in-1 account with block functionality</h5>
            <ul>
              <li>Delivery & MTF Brokerage: 0.5% per executed order.</li>
              <li>Intraday Brokerage: 0.035% per executed order.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChargesExplained;
