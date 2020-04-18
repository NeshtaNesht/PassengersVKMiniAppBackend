const express = require("express");
const bodyParser = require("body-parser");

// Как появится модель данных, необходимо её также объявить const model = require("./Models/model")

class Application {
  constructor() {
    this.expressApp = express();

    this.attachRouter();
  }

  /**
   * Middleware
   */
  attachRouter() {
    let app = this.expressApp;
    // Преобразование json в готовый объект
    let jsonParser = bodyParser.json();

    // Далее необходимо объявить все запросы, которые будут приходить с фронта и забиндить на конкретный запрос нужную функцию
    // Например
    // app.get("/api/get_users", this.ourFunction.bind(this))
    // app.post("api/add_user", jsonParser, this.addFunction.bind(this))
    app.get("/", this.index.bind(this));
  }

  index(req, res) {
    res.send("<h1>it's working!</h1>");
  }
}

module.exports = Application;
