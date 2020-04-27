var admin = require("firebase-admin");
admin.initializeApp({
  credential: admin.credential.applicationDefault(),
  databaseURL: "https://PassengersVKMiniApp.firebaseio.com",
});
var db = admin.database();

module.exports = db;
