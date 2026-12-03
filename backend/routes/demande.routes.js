const express = require("express");
const router = express.Router();

const { AjouterDemande, AfficherDemande, AfficherDemandeEnAttente, FiltrerDemande } = require("../Controller/demande.controller");
const verifyToken = require("../middlewares/verifyToken");

router.post("/demande", verifyToken, AjouterDemande);
router.get("/demande", AfficherDemande);
router.get("/demande/filtre", FiltrerDemande);
router.get("/demande/attente", AfficherDemandeEnAttente);

module.exports = router;