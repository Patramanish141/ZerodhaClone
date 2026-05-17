import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sellQuantities, setSellQuantities] = useState({});

  const fetchOrders = async () => {
    try {
      const response = await axios.get("http://localhost:3002/allOrders");
      setOrders(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching orders:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleSellQtyChange = (stockName, value) => {
    setSellQuantities({
      ...sellQuantities,
      [stockName]: value,
    });
  };

  const getAvailableQty = (stockName, price) => {
    const buys = orders.filter(
      (o) => o.name === stockName && o.price === price && o.mode === "BUY",
    );
    const sells = orders.filter(
      (o) => o.name === stockName && o.price === price && o.mode === "SELL",
    );

    const totalBought = buys.reduce((sum, o) => sum + o.qty, 0);
    const totalSold = sells.reduce((sum, o) => sum + o.qty, 0);

    return totalBought - totalSold;
  };

  const handleSell = async (stockName, price) => {
    try {
      const sellQty = Number(sellQuantities[stockName]);
      const available = getAvailableQty(stockName, price);

      if (!sellQty || sellQty <= 0) {
        alert("Please enter a valid quantity");
        return;
      }

      if (sellQty > available) {
        alert(`You can only sell up to ${available} shares`);
        return;
      }

      const response = await axios.post("http://localhost:3002/sellOrder", {
        name: stockName,
        qty: sellQty,
        price: price,
      });

      alert(response.data.message || "Sell order placed successfully!");

      setSellQuantities({
        ...sellQuantities,
        [stockName]: "",
      });

      await fetchOrders();
    } catch (err) {
      console.error("Error selling:", err);
      alert(err.response?.data?.message || "Error placing sell order");
    }
  };

  const getUniqueStocks = () => {
    const stockMap = new Map();

    orders.forEach((order) => {
      const key = `${order.name}-${order.price}`;
      if (!stockMap.has(key)) {
        stockMap.set(key, {
          name: order.name,
          price: order.price,
          available: getAvailableQty(order.name, order.price),
        });
      }
    });

    return Array.from(stockMap.values()).filter((stock) => stock.available > 0);
  };

  if (loading) {
    return <div className="orders">Loading...</div>;
  }

  const uniqueStocks = getUniqueStocks();

  return (
    <div className="orders">
      {orders.length === 0 ? (
        <div className="no-orders">
          <p>You haven't placed any orders today</p>
          <Link to={"/"} className="btn">
            Get started
          </Link>
        </div>
      ) : (
        <>
          {/* Holdings Section */}
          {uniqueStocks.length > 0 && (
            <div className="holdings-section">
              <h3>Your Holdings</h3>
              <table>
                <thead>
                  <tr>
                    <th>Stock Name</th>
                    <th>Available Qty</th>
                    <th>Price</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {uniqueStocks.map((stock) => (
                    <tr key={`${stock.name}-${stock.price}`}>
                      <td>{stock.name}</td>
                      <td>{stock.available}</td>
                      <td>₹{stock.price}</td>
                      <td>
                        <div
                          style={{
                            display: "flex",
                            gap: 8,
                            alignItems: "center",
                          }}
                        >
                          <input
                            type="number"
                            min="1"
                            max={stock.available}
                            placeholder="Qty"
                            value={sellQuantities[stock.name] || ""}
                            style={{ width: 90 }}
                            onChange={(e) =>
                              handleSellQtyChange(stock.name, e.target.value)
                            }
                          />
                          <button
                            className="btn btn-sell"
                            onClick={() => handleSell(stock.name, stock.price)}
                          >
                            Sell
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Complete Transaction History */}
          <div className="orders-list">
            <h3>Complete Transaction History</h3>
            <table>
              <thead>
                <tr>
                  <th>Date & Time</th>
                  <th>Stock Name</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Type</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>{new Date(order.createdAt).toLocaleString()}</td>
                    <td>{order.name}</td>
                    <td>{order.qty}</td>
                    <td>₹{order.price}</td>
                    <td>
                      <span
                        className={
                          order.mode === "BUY" ? "buy-badge" : "sell-badge"
                        }
                      >
                        {order.mode}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default Orders;
