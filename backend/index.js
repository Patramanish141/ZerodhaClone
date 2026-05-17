require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { createSecretToken } = require("./utils/SecretToken");
const { verifyUser } = require("./middleware/verifyUser");

const { MONGO_URL } = process.env;

const { HoldingsModel } = require("./models/HoldingsModel");
const { PositionsModel } = require("./models/PositionsModel");
const { OrdersModel } = require("./models/OrdersModel");
const User = require("./models/UserModel");

const PORT = process.env.PORT || 3002;

const app = express();

const dns = require("dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

mongoose
  .connect(MONGO_URL)
  .then(() => console.log("MongoDB is connected successfully"))
  .catch((err) => console.error(err));

app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(bodyParser.json());
app.use(express.json());

app.post("/signup", async (req, res) => {
  try {
    const { email, password, username, createdAt } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.json({ message: "User already exists" });
    }

    const user = await User.create({ email, password, username, createdAt });
    const token = createSecretToken(user._id);

    res.cookie("token", token, {
      withCredentials: true,
      httpOnly: false,
      sameSite: "lax", // 👈 add this
      secure: false, // 👈 add this (false for localhost)
      domain: "localhost",
    });

    res.status(201).json({
      message: "User signed in successfully",
      success: true,
      user,
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "Error creating user", success: false });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.json({ message: "All fields are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ message: "Incorrect password or email" });
    }

    const auth = await bcrypt.compare(password, user.password);
    if (!auth) {
      return res.json({ message: "Incorrect password or email" });
    }

    const token = createSecretToken(user._id);
    res.cookie("token", token, {
      withCredentials: true,
      httpOnly: false,
      sameSite: "lax", // 👈 add this
      secure: false, // 👈 add this (false for localhost)
      domain: "localhost",
    });

    res
      .status(200)
      .json({ message: "User logged in successfully", success: true });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Error logging in", success: false });
  }
});

app.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.status(200).json({ message: "Logged out successfully", success: true });
});

app.post("/verify", (req, res) => {
  const token = req.cookies.token;

  if (!token) {
    return res.json({ status: false });
  }

  jwt.verify(token, process.env.TOKEN_KEY, async (err, data) => {
    if (err) {
      return res.json({ status: false });
    } else {
      const user = await User.findById(data.id);
      if (user) {
        return res.json({ status: true, user: user.username });
      } else {
        return res.json({ status: false });
      }
    }
  });
});

app.get("/allHoldings", verifyUser, async (req, res) => {
  let allHoldings = await HoldingsModel.find({});
  res.json(allHoldings);
});

app.get("/allPositions", verifyUser, async (req, res) => {
  let allPositions = await PositionsModel.find({});
  res.json(allPositions);
});

app.post("/newOrder", verifyUser, async (req, res) => {
  let newOrder = new OrdersModel({
    name: req.body.name,
    qty: req.body.qty,
    price: req.body.price,
    mode: req.body.mode,
  });

  await newOrder.save();
  res.send("Order Placed");
});

app.post("/sellOrder", verifyUser, async (req, res) => {
  try {
    const { name, qty, price } = req.body;
    const qtyToSell = Number(qty);

    const buyOrders = await OrdersModel.find({ name, price, mode: "BUY" });
    const totalAvailable = buyOrders.reduce((sum, order) => sum + order.qty, 0);

    if (totalAvailable < qtyToSell) {
      return res.status(400).json({
        message: `Cannot sell ${qtyToSell} shares. You only have ${totalAvailable} shares available.`,
      });
    }

    const sellOrder = new OrdersModel({
      name,
      qty: qtyToSell,
      price,
      mode: "SELL",
    });
    await sellOrder.save();

    res.json({ message: "Sell order placed successfully" });
  } catch (error) {
    console.error("Error selling order:", error);
    res.status(500).json({ message: "Error processing sell order" });
  }
});

app.get("/allOrders", verifyUser, async (req, res) => {
  try {
    const orders = await OrdersModel.find({}).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ message: "Error fetching orders" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
