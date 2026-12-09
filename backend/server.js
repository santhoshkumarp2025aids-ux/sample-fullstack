
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");

const errormiddleware = require("./middleware/errorhandlingmiddleware");
const ratelimitmiddleware = require("./middleware/ratelimitmiddleware");

const app = express();

const allowedorigin = [
  "http://localhost:5173",
  "https://sample-fullstack.vercel.app"
];

const corsOption = {
  origin: function (origin, callback) {
    if (!origin || allowedorigin.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not Allowed By Cors"));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOption));
app.use(express.json());

app.use(ratelimitmiddleware);

app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);

app.get("/api/get", (req, res) => {
  res.send("Backend API is working successfully!");
});

app.use(errormiddleware);


const startServer = async () => {
  try {
    await connectDB();

    app.listen(5001, () => {
      console.log("Server is running on port 5001");
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
