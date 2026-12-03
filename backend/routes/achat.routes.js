const express = require("express");
const router = express.Router();

const { AjouterAchat, AfficherAchat } = require("../Controller/achat.controller");
const verifyToken = require("../middlewares/verifyToken")
router.post("/achat", verifyToken, AjouterAchat);
router.get("/achat", AfficherAchat);

module.exports = router;