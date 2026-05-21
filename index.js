
require("dotenv").config(); 
const express = require("express");
const cors = require("cors");
const connectDB = require("./configs/db");
const catererRoutes = require("./routes/caterer.route");
const notFound = require("./middlewares/notFound");
const errorHandler = require("./middlewares/errorHandler");
connectDB();
const app = express();
const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(",").map((o) => o.trim())
  : ["http://localhost:3000", "http://localhost:5173","https://caterers-wale-seven.vercel.app"];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS blocked for origin: ${origin}`));
      }
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "10kb" }));

app.use(express.urlencoded({ extended: true }));

app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    status: "Server is running",
    environment: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/caterers", catererRoutes);
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "API is running successfully",
  });
});
app.use(notFound);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`\n🚀 Server started`);
  console.log(`   ➜ Local:   http://localhost:${PORT}`);
  console.log(`   ➜ Health:  http://localhost:${PORT}/health`);
  console.log(`   ➜ API:     http://localhost:${PORT}/api/caterers`);
  console.log(`   ➜ Env:     ${process.env.NODE_ENV || "development"}\n`);
  console.log(`   ➜ Env:     ${process.env.NODE_ENV || "development"}\n`);
});

process.on("SIGTERM", () => {
  console.log("SIGTERM received — shutting down gracefully");
  process.exit(0);
});

module.exports = app; 