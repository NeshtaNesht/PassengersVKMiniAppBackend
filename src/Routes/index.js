const express = require("express");
const router = express.Router();
const AppRouter = require("./app.routes");

router.use("/app", AppRouter);

module.exports = router;
