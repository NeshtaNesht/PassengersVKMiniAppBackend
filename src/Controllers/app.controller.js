var db = require("../db");

class AppController {
  async getTrips(cityFrom) {
    let model = require("../Models/Operation");
    let res = [];

    await db
      .collection(model.OPERATION)
      .where("detail.cityFrom", "==", cityFrom)
      .get()
      .then((data) => {
        data.forEach((i) => {
          res.push({ id: i.id, data: i.data() });
        });
      })
      .catch(() => {
        res = null;
      });
    return res;
  }

  async init(req, res) {
    const trips = await this.getTrips(req.query.city);
    if (trips !== null) {
      res.send(trips);
    } else {
      res.send(400);
    }
  }
  // getTest(req, res) {
  //   db.collection("test")
  //     .where("name", "==", "Anton")
  //     .get()
  //     .then((snapshot) => {
  //       let result = [];
  //       snapshot.forEach((doc) => {
  //         result.push({
  //           id: doc.id,
  //           data: doc.data(),
  //         });
  //       });
  //       res.send(result);
  //     })
  //     .catch((err) => {
  //       res.sendStatus(404);
  //       console.log("Error:", err);
  //     });
  // }
  // setTest(req, res) {
  //   db.collection("test")
  //     .doc("POSTDATA")
  //     .set({
  //       name: "Evgen",
  //       lastname: "evgeshka",
  //     })
  //     .then(() => {
  //       console.log("Post send");
  //     });
  // }
  // Методы для запросов к БД

  /**
   * Добавление юзера в БД
   * @param {object} req req.body - приход с фронтенда
   * @param {object} res отправка на фронт ответов
   */
  setUser(req, res) {
    // db.collection("users")
    //   .doc()
    //   .set({
    //     ...req.body,
    //   })
    //   .then(() => {
    //     res.sendStatus(200);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //     res.sendStatus(404);
    //   });
  }

  // setTrips() {
  // let modelOperation = require("../Models/Operation");
  // modelOperation.model.date_create = new Date();
  // modelOperation.model.id_vkUser = req.body.id;
  // modelOperation.model.first_name = req.body.first_name;
  // modelOperation.model.last_name = req.body.last_name;
  // modelOperation.model.photoUser = req.body.photo_100;
  // modelOperation.model.parent_doc = null;
  // modelOperation.model.status = 1;
  // modelOperation.model.detail.auto = "Audi";
  // modelOperation.model.detail.autoColor = "Красный";
  // modelOperation.model.detail.autoNum = "В997НТ96";
  // modelOperation.model.detail.cityFrom = "Полевской";
  // modelOperation.model.detail.cityTo = "Екатеринбург";
  // modelOperation.model.detail.comment = "Тестовые данные";
  // db.collection(modelOperation.OPERATION)
  //   .doc()
  //   .set(modelOperation.model)
  //   .then(() => {
  //     res.sendStatus(200);
  //   })
  //   .catch((err) => {
  //     console.log(err);
  //     res.sendStatus(400);
  //   });
  // }
}

module.exports = new AppController();
