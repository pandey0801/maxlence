// require('dotenv').config();
// const http = require('http');
// const app = require('./app');
// const sequelize = require('./config/database');

// const PORT = process.env.PORT || 5000;

// const start = async () => {
//   try {
//     await sequelize.sync({ alter: true });
//     console.log('Database synced');

//     const server = http.createServer(app);

//     server.listen(PORT, () => {
//       console.log(`Server running on port ${PORT}`);
//     });
//   } catch (err) {
//     console.error('Failed to start server:', err);
//     process.exit(1);
//   }
// };

// start();



require("dotenv").config();

const express = require("express");
const sequelize = require("./config/database");

require("./models");
const authRoutes = require("./routes/auth.routes");

const app = express();

app.use(express.json());

app.use("/api/auth", authRoutes);

sequelize
  .sync({ alter: true })
  .then(() => {
    console.log("Database Connected, Tables Created");
    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((err) => {
    console.error("Database Error:", err);
  });



