const db = require("../Config/db");

const AjouterActivite = async (description, type, user_id, departement_id) => {

    const [resultat] = await db.execute("INSERT INTO activites(description, type, user_id) VALUES(?,?,?)", [description, type, user_id]);

    return resultat;
}

const AfficherActivites = async () => {

    const [resultat] = await db.execute("SELECT*FROM activites ORDER BY id DESC LIMIT 5");

    return {
        success: true,
        resultat
    }
}

module.exports = { AjouterActivite, AfficherActivites };