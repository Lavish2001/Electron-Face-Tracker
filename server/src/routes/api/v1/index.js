const express = require("express");
const router = express.Router();
const user = require("./user");
const session = require("./session");

router.use("/user", user);
router.use("/session", session);

module.exports = router;