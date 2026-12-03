const AchatService = require("../Service/achat.service");
const ActiviteService = require("../Service/activite.service");

const AjouterAchat = async (req, res, next) => {

    const { date_achat, demande_id, details } = req.body;

    try {
        const resultat = await AchatService.AjouterAchat(date_achat, demande_id, details);

        await ActiviteService.AjouterActivite("Achat du matériel", "Achat", req.user.id);


        return res.status(201).json({
            success: resultat.success,
            message: resultat.message
        })
    } catch (error) {
        next(error);
        console.log(error);

    }
}

const AfficherAchat = async (req, res, next) => {

    try {
        const resultat = await AchatService.AfficherAchat();

        return res.status(200).json({
            success: resultat.success,
            resultat
        })
    } catch (error) {
        next(error)
    }
}
module.exports = { AjouterAchat, AfficherAchat }