const express = require("express");
const router = express.Router();

const { AfficherDepartements, AddDepartements } = require("../Controller/departements.controller")

router.get("/departement", AfficherDepartements);
router.post("/departement", AddDepartements);

module.exports = router;