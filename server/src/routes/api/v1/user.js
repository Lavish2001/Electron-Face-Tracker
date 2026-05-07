const express = require("express");
const router = express.Router();
const user = controller("user");
const auth = middleware("auth");
const admin = middleware("admin");

router.post("/signup", user.signup);
router.post("/login", user.login);
router.get("/me", auth, user.me);
router.get("/all", admin, user.all);


module.exports = router;