var admin = require("firebase-admin");

var serviceAccount = require("./passengersvkminiapp-firebase-adminsdk-au0zs-925cb6f26b.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://passengersvkminiapp.firebaseio.com"
});

var db = admin.firestore();

module.exports = db;