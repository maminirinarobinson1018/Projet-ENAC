
const db = require("../Config/db");

const Dashboard = async (req, res, next) => {
    try {
        const sqlDemande = `
            SELECT COUNT(*) AS totalDemande
            FROM demande_achat
        `;

        const sqlDemandeEnAttente = `
            SELECT COUNT(*) AS totalEnAttente
            FROM demande_achat
            WHERE status = 'en_attente'
        `;

        const sqlDemandeValide = `
            SELECT COUNT(*) AS totalValide
            FROM demande_achat
            WHERE status = 'validee'
        `;

        const sqlDemandeRefuse = `
            SELECT COUNT(*) AS totalRefuse
            FROM demande_achat
            WHERE status = 'refusee'
        `;

        const sqlDemandeEncours = `
            SELECT COUNT(*) AS totalEnCours
            FROM demande_achat
            WHERE status = 'en_cours'
        `;

        // Executer toutes les requêtes simultanément
        const [
            [DemandeTotal],
            [DemandeEnAttente],
            [DemandeValide],
            [DemandeRefuse],
            [DemandeEnCours]
        ] = await Promise.all([
            db.query(sqlDemande),
            db.query(sqlDemandeEnAttente),
            db.query(sqlDemandeValide),
            db.query(sqlDemandeRefuse),
            db.query(sqlDemandeEncours)
        ]);

        // Récupérer les résultats
        const demande = DemandeTotal[0].totalDemande;
        const demandeEnAttente = DemandeEnAttente[0].totalEnAttente;
        const demandeValide = DemandeValide[0].totalValide;
        const demandeRefuse = DemandeRefuse[0].totalRefuse;
        const demandeEncours = DemandeEnCours[0].totalEnCours;

        return res.status(200).json({
            success: true,
            demande,
            demandeEnAttente,
            demandeValide,
            demandeEncours,
            demandeRefuse
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

module.exports = { Dashboard };
