const model = {
  //id_oper: 0, // id операции
  id_vkUser: 0, // id пользователя вк
  first_name: "",
  last_name: "",
  photoUser: "",
  parent_doc: null, // id родительской операции
  date_create: null, // дата создания
  status: 0, //(в поиске попутчика/в поиске машины) || (закрыта (водила уехал и закрыл заявку))
  detail: {
    cityFrom: "",
    cityTo: "",
    auto: "",
    autoNum: "",
    autoColor: "",
    comment: "",
  },
};

const OPERATION = "Operation";

module.exports.model = model;
module.exports.OPERATION = OPERATION;
