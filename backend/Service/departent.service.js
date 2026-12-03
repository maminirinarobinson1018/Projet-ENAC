const db = require("../Config/db");

const AjouterDepartements = async (nom_departements) => {

    const [resultat] = await db.execute("INSERT INTO Departements(nom_departements) VALUES(?)", [nom_departements]);

    return {
        success: true,
        message: "Vous avez ajouté un département"
    }
}

const AfficherDepartements = async () => {

    const [resultat] = await db.execute("SELECT*FROM Departements");

    if (resultat.affectedRows === 0) {
        return {
            success: false,
            message: "Aucune département"
        }
    }
    return {
        success: true,
        resultat: resultat
    }
}
module.exports = { AfficherDepartements, AjouterDepartements };