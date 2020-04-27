var db = require("../db");

class AppController {
  getTest(req, res) {
    let id = 1;
    db.ref(`test/${id}`)
      .once("value")
      .then((r) => console.log(r.val()));
  }

  // Методы для запросов к БД
}

module.exports = new AppController();
