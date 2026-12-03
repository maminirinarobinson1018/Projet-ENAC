const db = require("../Config/db");

const AjouterAchat = async (date_achat, demande_id, details) => {

    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        const sql = "INSERT INTO achat(date_achat, demande_id) VALUES(?,?)";

        const [achat] = await connection.query(sql, [date_achat, demande_id]);

        const achat_id = achat.insertId;

        const codesql = "INSERT INTO details_achat (designation,PrixU, nombre, nom_frns, tel_frns, achat_id) VALUES (?,?,?,?,?,?)";

        for (let detail of details) {
            await connection.query(codesql, [detail.designation, detail.PrixU, detail.nombre, detail.nom_frns, detail.tel_frns, achat_id]);

        }
        //mettre à jour le demande après l'achat
        await connection.query("UPDATE demande_achat SET status='livre' WHERE id=? ", [demande_id]);

        await connection.commit();

        return {
            success: true,
            message: "Vous avez ajouté un achat",
        }

    } catch (error) {
        await connection.rollback();
        throw error;

    } finally {
        await connection.release();
    }
}

const AfficherAchat = async (page = 1, limit = 3) => {

    const offset = (page - 1) * limit;
    const sql = "SELECT*FROM achat ORDER BY date_achat DESC limit ? offset ?";
    const codesql = "SELECT*FROM details_achat";

    const [resultat] = await db.query(sql, [limit, offset]);
    const [details] = await db.query(codesql);
    const [count] = await db.query("SELECT COUNT(*) AS total FROM achat");

    const total = count[0].total;

    const AchatAvecDetails = resultat.map((result) => ({
        ...result, details: details.filter((detail) => detail.achat_id === result.id)
    }));

    return {
        success: true,
        AchatAvecDetails, page, limit, total, totalPage: Math.ceil(total / limit)
    }

}



module.exports = { AjouterAchat, AfficherAchat }