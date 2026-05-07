const express = require("express");
const router = express.Router();
const session = controller("session");
const auth = middleware("auth");
const admin = middleware("admin");

router.post("/create", auth, session.create);
router.patch("/update", auth, session.update);
router.get("/user/:id", admin, session.user);


module.exports = router;