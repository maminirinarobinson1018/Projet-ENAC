const db = require("../Config/db");

const DemandeParDepartements = async () => {

    const sql = `
    SELECT
    dep.nom_departements,
    COUNT(d.id) AS totalDemande
FROM Departements dep
LEFT JOIN demande_achat d
    ON d.departement_id = dep.id
GROUP BY
    dep.id,
    dep.nom_departements
ORDER BY totalDemande DESC;
    `
    const [resultat] = await db.query(sql);

    return {
        success: true,
        resultat
    }
}

const GraphiquePieChart = async () => {
    const sql = "SELECT status, COUNT(*) As total FROM demande_achat GROUP BY status";

    const [resultat] = await db.query(sql);

    return {
        success: true,
        resultat
    }
}

module.exports = { DemandeParDepartements, GraphiquePieChart };