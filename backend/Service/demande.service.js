const db = require("../Config/db");

const AjouterDemande = async (date_demande, departement_id, user_id, details) => {

    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        const sql = "INSERT INTO demande_achat(date_demande, departement_id, user_id) VALUES(?,?,?)";

        const [demandes] = await connection.query(sql, [date_demande, departement_id, user_id]);

        const demandeId = demandes.insertId;

        const codesql = "INSERT INTO details_demande_achat(demande_id, designation, quantite, motif) VALUES(?,?,?,?)";

        for (let detail of details) {
            await connection.query(codesql, [demandeId,
                detail.designation,
                detail.quantite,
                detail.motif
            ])
        }

        await connection.commit();
        return {
            success: true,
            message: "Vous avez ajouté un matériel",
        }
    } catch (error) {
        await connection.rollback();
        console.log(error);

    } finally {
        await connection.release();
    }

}

const AfficherDemande = async (page = 1, limit = 4) => {

    const connection = await db.getConnection();

    const offset = (page - 1) * limit;

    try {

        // 1. Maka ny demandes araka ny pagination
        const sql = `
            SELECT
                d.id,
                d.date_demande,
                d.status,
                s.nom_departements
            FROM demande_achat d
            INNER JOIN Departements s
                ON d.departement_id = s.id
            ORDER BY d.id DESC
            LIMIT ? OFFSET ?
        `;

        const [demandes] = await connection.execute(
            sql,
            [limit, offset]
        );

        // Raha tsy misy demande
        if (demandes.length === 0) {
            const [count] = await connection.execute(
                "SELECT COUNT(*) AS total FROM demande_achat"
            );

            const total = count[0].total;

            return {
                resultat: [],
                page,
                limit,
                total,
                totalPage: Math.ceil(total / limit)
            };
        }

        // 2. Maka ny ID an'ireo demandes
        const ids = demandes.map(demande => demande.id);

        // 3. Maka ny détails mifandraika amin'ireo demandes ireo
        const placeholders = ids.map(() => "?").join(",");

        const sqlDetails = `
            SELECT *
            FROM details_demande_achat
            WHERE demande_id IN (${placeholders})
        `;

        const [details] = await connection.execute(
            sqlDetails,
            ids
        );

        // 4. Maka ny totalin'ny demandes
        const [count] = await connection.execute(
            "SELECT COUNT(*) AS total FROM demande_achat"
        );

        const total = count[0].total;

        // 5. Mampifandray ny demandes sy ny détails
        const resultat = demandes.map(demande => ({

            ...demande,

            details: details.filter(
                detail => detail.demande_id === demande.id
            )

        }));

        return {
            resultat,
            page,
            limit,
            total,
            totalPage: Math.ceil(total / limit)
        };

    } catch (error) {

        console.log(error);
        throw error;

    } finally {

        connection.release();

    }
};

//demande en attente

const AfficherDemandeEnAttente = async () => {

    const sql = "SELECT d.id, d.date_demande, s.nom_departements FROM demande_achat d INNER JOIN Departements s ON d.departement_id=s.id WHERE status='en_attente'";

    const [resultat] = await db.query(sql);

    return resultat;
}

const FiltrerDemande = async (date_demande, status, page, limit) => {

    const offset = (page - 1) * limit;

    let sql = `
        SELECT
            d.id,
            d.date_demande,
            d.status,
            s.nom_departements,
            dd.id AS detail_id,
            dd.designation,
            dd.motif,
            dd.quantite
        FROM demande_achat d
        INNER JOIN Departements s
            ON d.departement_id = s.id
        LEFT JOIN details_demande_achat dd
            ON d.id = dd.demande_id
        WHERE 1 = 1
    `;

    const valeurs = [];

    if (date_demande) {
        sql += " AND DATE(d.date_demande) = ?";
        valeurs.push(date_demande);
    }

    if (status) {
        sql += " AND d.status = ?";
        valeurs.push(status);
    }

    sql += " ORDER BY d.date_demande DESC LIMIT ? OFFSET ?";

    valeurs.push(Number(limit), Number(offset));

    const [rows] = await db.execute(sql, valeurs);

    // Maka ny total des demandes
    let sqlTotal = `
        SELECT COUNT(*) AS total
        FROM demande_achat d
        WHERE 1 = 1
    `;

    const valeursTotal = [];

    if (date_demande) {
        sqlTotal += " AND DATE(d.date_demande) = ?";
        valeursTotal.push(date_demande);
    }

    if (status) {
        sqlTotal += " AND d.status = ?";
        valeursTotal.push(status);
    }

    const [totalResult] = await db.execute(sqlTotal, valeursTotal);

    const total = totalResult[0].total;
    const totalPage = Math.ceil(total / limit);

    // Regrouper les détails par demande
    const demandesMap = new Map();

    rows.forEach((row) => {
        if (!demandesMap.has(row.id)) {
            demandesMap.set(row.id, {
                id: row.id,
                date_demande: row.date_demande,
                status: row.status,
                nom_departements: row.nom_departements,
                details: [],
            });
        }

        if (row.detail_id) {
            demandesMap.get(row.id).details.push({
                id: row.detail_id,
                designation: row.designation,
                motif: row.motif,
                quantite: row.quantite,
            });
        }
    });

    return {
        resultat: Array.from(demandesMap.values()),
        totalPage,
    };
};
module.exports = { AjouterDemande, AfficherDemande, AfficherDemandeEnAttente, FiltrerDemande };