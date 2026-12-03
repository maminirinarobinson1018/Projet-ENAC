const pool = require("../Config/db")

const AfficherDemandeTransmettre = async () => {
    const sql = `
    SELECT
    t.id AS transmission_id,
    t.date_envoi,
    t.message,
    tf.nom_fichier,
    d.id AS demande_id,
    dep.nom_departements
FROM transmission_achat t
INNER JOIN transmission_fichier tf
    ON t.id = tf.transmission_id
INNER JOIN demande_achat d
    ON t.demande_id = d.id
INNER JOIN Departements dep
    ON d.departement_id = dep.id
ORDER BY t.id DESC
    `;

    const [resultat] = await pool.query(sql);

    return {
        success: true,
        resultat
    }
}

module.exports = { AfficherDemandeTransmettre }