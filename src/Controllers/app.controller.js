var db = require("../db");

class AppController {
  getTest(req, res) {
    db.collection('test').get()
    .then((snapshot)=> {
      snapshot.forEach((doc)=>{
        console.log(doc.id, '=>', doc.data());
      });
    })
    .catch((err)=>{
      console.log('Error:', err);
    });
  };
  setTest(req,res){
    db.collection('test').doc('POSTDATA').set({
      'name':'Evgen',
      'lastname':'evgeshka'
    }).then(()=>{
      console.log("Post send");
    });
  };
  // Методы для запросов к БД
}

module.exports = new AppController();
