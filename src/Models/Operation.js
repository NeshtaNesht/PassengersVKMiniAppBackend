export const model = {
  id_oper: 0, // id операции
  id_vkUser: 0, // id пользователя вк
  parent_uid: 0, // id родительской операции
  date_create: new Date.now(), // дата создания
  status: 0, //(в поиске попутчика/в поиске машины) || (закрыта (водила уехал и закрыл заявку))
};

export const OPERATION = "Operation";
