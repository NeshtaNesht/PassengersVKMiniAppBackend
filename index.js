const Application = require("./src/App");
const config = require("./config.json");

let app = new Application();

// Т.к. в Application есть свойство expressApp, то мы можем к нему обратиться
app.expressApp.listen(config.port, config.host, () => {
  console.log(`Сервер работает на порту ${config.port}`);
});
