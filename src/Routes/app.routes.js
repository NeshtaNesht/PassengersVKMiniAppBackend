const express = require("express");
const router = express.Router();
const AppController = require("../Controllers/app.controller");

// Роутинг к различным методам AppControlelr в зависимости от запроса
router.route("/");
//   .get(AppController.method1)
//   .post(AppController.method2)
//   .put(AppController.method3)
//   .delete(AppController.method4);

module.exports = router;
