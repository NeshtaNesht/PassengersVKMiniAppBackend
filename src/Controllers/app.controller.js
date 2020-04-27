var db = require("../db");

class AppController {
  getTest(req, res) {
    db.collection("test")
      .where("name", "==", "Anton")
      .get()
      .then((snapshot) => {
        let result = [];
        snapshot.forEach((doc) => {
          result.push(doc.data());
        });
        res.send(result);
      })
      .catch((err) => {
        res.sendStatus(404);
        console.log("Error:", err);
      });
  }
  setTest(req, res) {
    db.collection("test")
      .doc("POSTDATA")
      .set({
        name: "Evgen",
        lastname: "evgeshka",
      })
      .then(() => {
        console.log("Post send");
      });
  }
  // Методы для запросов к БД
}

module.exports = new AppController();
