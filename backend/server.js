require("dotenv").config();
const cors = require("cors");
const express = require("express");
const sequelize = require("./config/database");
const userRoutes = require("./routes/user.routes");


require("./models");
const authRoutes = require("./routes/auth.routes");


const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);



app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);



sequelize
  .sync()
  .then(() => {
    console.log("Database Connected, Tables Created");
    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((err) => {
    console.error("Database Error:", err);
  });



