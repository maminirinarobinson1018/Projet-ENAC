const express = require("express");
const router = express.Router();

const { DemandeDepartements, GraphiquePieChart } = require("../Controller/DemandeParDepartements.controller");

router.get("/demandeParDepartement", DemandeDepartements);
router.get("/graphique", GraphiquePieChart);

module.exports = router;
