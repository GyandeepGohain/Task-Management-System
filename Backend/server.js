const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// ADD THESE — catches hidden crashes
process.on("uncaughtException", (err) => {
  console.log("CRASH:", err.message);
  console.log(err.stack);
});

process.on("unhandledRejection", (err) => {
  console.log("REJECTION:", err.message);
  console.log(err.stack);
});

app.get("/", (req, res) => res.json({ message: "API is running..." }));

app.use("/api/auth", require("./Routes/authRoutes"));
app.use("/api/tasks", require("./Routes/taskRoutes"));
app.use("/api/users", require("./Routes/userRoutes"));

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));