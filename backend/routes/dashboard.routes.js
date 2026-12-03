const express = require("express");
const router = express.Router();

const { Dashboard } = require("../Controller/Dashboard.controller");

router.get("/dashboard", Dashboard);

module.exports = router;