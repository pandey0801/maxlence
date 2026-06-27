const sequelize = require("../config/database");

sequelize.authenticate()
    .then(() => {
        console.log("Database Connected");
    })
    .catch((err) => {
        console.log(err);
    });