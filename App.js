const express = require("express");
const config = require("./config.json");
const app = express();
const bodyParser = require("body-parser");
const routes = require("./src/Routes/index");

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use("/api", routes);

app.listen(config.port, config.host, () => {
  console.log(`Сервер работает на порту ${config.port}`);
});
