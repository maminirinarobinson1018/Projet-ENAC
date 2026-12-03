const transporter = require("../Config/mail");
const pool = require("../Config/db");
const AppService = require("../Service/demandeTransmettre.service");
const ActiviteService = require("../Service/activite.service");

const AfficherDemandeValide = async (req, res, next) => {

    const sql = "SELECT d.id,d.date_demande, d.status, dep.nom_departements FROM demande_achat d INNER JOIN Departements dep ON dep.id=d.departement_id WHERE status='validee'"

    try {
        const [resultat] = await pool.query(sql);

        return res.status(200).json({
            success: true,
            resultat
        })
    } catch (error) {
        next(error)
    }
}

const EnvoyerEmail = async (req, res, next) => {

    let connection;

    const userId = req.user.id;

    try {
        const { date_envoi, message, demande_id } = req.body;

        //     console.log(req);

        const fichiers = req.files;

        if (!fichiers) {
            return res.status(400).json({
                success: false,
                message: "Veuillez joindre un fichier"
            })
        }

        connection = await pool.getConnection();

        await connection.beginTransaction();

        const sql = "INSERT INTO transmission_achat (date_envoi, message, demande_id) VALUES(?,?,?)";
        const [transmission] = await connection.query(sql, [date_envoi, message, demande_id]);
        const transmissionId = transmission.insertId;

        for (const fichier of fichiers) {
            await connection.query(`INSERT INTO transmission_fichier (nom_fichier, transmission_id) VALUES(?,?)`,
                [fichier.filename, transmissionId]);

        }

        const info = await transporter.sendMail({
            from: process.env.USER_EMAIL,
            to: "nelsonedoaurd134@gmail.com",
            subject: `[DEMANDE-${demande_id}] Nouvelle Demande `,
            html: `
               <h3>Demande achat matériel informatique</h3>
                <p>${message}</p>
                <a href="https://google.com">Cliquez ici pour accepter ou réfuser</a>
            `,
            attachments: fichiers.map((fichier) => ({
                filename: fichier.originalname,
                path: fichier.path
            }))
        });

        const demandeAchat = "UPDATE demande_achat SET status = 'en_cours' WHERE id = ?";
        await connection.query(demandeAchat, [demande_id]);

        await ActiviteService.AjouterActivite("Transmission du demande", "trasmission", userId);

        await connection.commit();

        return res.status(200).json({
            success: true,
            message: "Demande envoyé avec succès"
        })
    } catch (error) {
        next(error);
        console.log(error);

        await connection.rollback()
    } finally {
        await connection.release();
    }
}

const AfficherDemandeTransmettre = async (req, res, next) => {

    try {
        const resultat = await AppService.AfficherDemandeTransmettre();

        return res.status(200).json({
            success: resultat.success,
            resultat
        })
    } catch (error) {
        next(error)
    }
}



module.exports = { EnvoyerEmail, AfficherDemandeTransmettre, AfficherDemandeValide };