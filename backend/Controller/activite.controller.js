const ActiviteService = require("../Service/activite.service");

const AfficherActivites = async (req, res, next) => {

    try {
        const result = await ActiviteService.AfficherActivites();

        return res.status(200).json({
            success: result.success,
            resultat: result.resultat
        })
    } catch (error) {
        next(error)
    }
}

module.exports = { AfficherActivites }