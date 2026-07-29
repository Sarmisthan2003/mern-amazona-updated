import express from "express";
import path from "path";
import mongoose from "mongoose";
import dotenv from "dotenv";
import seedRouter from "./routes/seedRoutes.js";
import productRouter from "./routes/productRoutes.js";
import userRouter from "./routes/userRoutes.js";
import orderRouter from "./routes/orderRoutes.js";
import uploadRouter from "./routes/uploadRoutes.js";
import recommendationRouter from "./routes/recommendationRoutes.js";
import razorpayRouter from "./routes/razorpayRoutes.js";
import stripeRouter from "./routes/stripeRoutes.js";

dotenv.config();

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("connected to db");
  })
  .catch((err) => {
    console.log(err.message);
  });

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/api/keys/paypal", (req, res) => {
  res.send(process.env.PAYPAL_CLIENT_ID || "sb");
});
app.get("/api/keys/google", (req, res) => {
  res.send({ key: process.env.GOOGLE_API_KEY || "" });
});
app.get("/api/keys/razorpay", (req, res) => {
  res.send({
    key: process.env.RAZORPAY_KEY_ID || "rzp_test_1DP5MMOk6cuIgg",
  });
});
app.get("/api/keys/stripe", (req, res) => {
  res.send({
    publishableKey:
      process.env.STRIPE_PUBLISHABLE_KEY ||
      "pk_test_1234567890abcdefghijklmnopqr",
  });
});

app.use("/api/upload", uploadRouter);
app.use("/api/seed", seedRouter);
app.use("/api/products", productRouter);
app.use("/api/users", userRouter);
app.use("/api/orders", orderRouter);
app.use("/api/recommendations", recommendationRouter);
app.use("/api/razorpay", razorpayRouter);
app.use("/api/stripe", stripeRouter);

const __dirname = path.resolve();
app.use(express.static(path.join(__dirname, "/frontend/build")));
app.get("*", (req, res) =>
  res.sendFile(path.join(__dirname, "/frontend/build/index.html"))
);

app.use((err, req, res, next) => {
  res.status(500).send({ message: err.message });
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`serve at http://localhost:${port}`);
});
