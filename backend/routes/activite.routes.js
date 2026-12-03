const express = require("express");
const router = express.Router();

const { AfficherActivites } = require("../Controller/activite.controller");

router.get("/activite", AfficherActivites);

module.exports = router;