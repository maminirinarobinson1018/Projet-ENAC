const dns = require("node:dns");

dns.setDefaultResultOrder("ipv4first");
require("dotenv").config();

const express = require("express");
const app = express();

const cors = require("cors");
const path = require("path");

const pool = require("./Config/db");
const synchroniserEmails = require("./Service/gmail.service");

app.use(cors());
app.use(express.json());

// Routes
const ErrorHandling = require("./middlewares/errorHandling");
const departementRoutes = require("./routes/departement.routes");
const authRoutes = require("./routes/auth.routes");
const demandeRoutes = require("./routes/demande.routes");
const mailRoutes = require("./routes/mail.routes");
const achatRoutes = require("./routes/achat.routes");
const googleRoute = require("./routes/google.routes");
const dashboardRoute = require("./routes/dashboard.routes");
const demandeParDepartements = require("./routes/DemandeFilter.routes");
const activiteRoutes = require("./routes/activite.routes");

// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api", departementRoutes);
app.use("/api", authRoutes);
app.use("/api", demandeRoutes);
app.use("/api", mailRoutes);
app.use("/api", achatRoutes);
app.use("/api", dashboardRoute);
app.use("/api", demandeParDepartements);
app.use("/api", activiteRoutes);
app.use("/auth", googleRoute);

app.use(ErrorHandling);

// =====================================
// SYNCHRONISATION AUTOMATIQUE GMAIL
// =====================================

let synchronisationEnCours = false;

const synchroniserTousLesComptes = async () => {
    try {
        const [responsables] = await pool.execute(`
            SELECT DISTINCT gt.user_id
            FROM google_tokens gt
            INNER JOIN users u ON u.id = gt.user_id
            WHERE u.role = 'Responsable'
        `);

        if (responsables.length === 0) {
            console.log("Aucun compte Gmail Responsable connecté.");
            return;
        }

        for (const responsable of responsables) {
            try {
                const resultat = await synchroniserEmails(
                    responsable.user_id
                );

                console.log(
                    `Synchronisation Gmail user ${responsable.user_id} : ${resultat.total} email(s)`
                );

            } catch (error) {
                console.error(
                    `Erreur Gmail user ${responsable.user_id} :`,
                    error.message
                );
            }
        }

    } catch (error) {
        console.error(
            "Erreur synchronisation automatique :",
            error.message
        );
    }
};

const lancerSynchronisation = async () => {
    if (synchronisationEnCours) {
        return;
    }

    synchronisationEnCours = true;

    try {
        await synchroniserTousLesComptes();
    } finally {
        synchronisationEnCours = false;
    }
};

// =====================================
// DEMARRAGE DU SERVEUR
// =====================================

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
    console.log(`Server est lancé sur le port ${PORT}`);

    // Première synchronisation au démarrage
    lancerSynchronisation();

    // Synchronisation toutes les 60 secondes
    setInterval(lancerSynchronisation, 60 * 1000);
});
