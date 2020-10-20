const express = require("express");
const router = express.Router();
const AppController = require("../Controllers/app.controller");

// Роутинг к различным методам AppControlelr в зависимости от запроса
router.route("/").get(AppController.init.bind(AppController)); //.get(AppController.getTest);
//.post(AppController.setTest);
//   .put(AppController.method3)
//   .delete(AppController.method4);

module.exports = router;
