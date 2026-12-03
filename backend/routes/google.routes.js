const express = require("express");
const router = express.Router();

const { GoogleLogin, GoogleCallback, GetEmails } = require("../Controller/Oauth.controller");
const verifyToken = require("../middlewares/verifyToken.js");

router.get("/google/login", verifyToken, GoogleLogin);
router.get("/google/callback", GoogleCallback);
router.get("/google/email", verifyToken, GetEmails);

module.exports = router;