const DepartementServices = require("../Service/departent.service");

const AddDepartements = async (req, res, next) => {

    const { nom_departements } = req.body;

    try {
        const resultat = await DepartementServices.AjouterDepartements(nom_departements);

        return res.status(201).json({
            success: resultat.success,
            message: resultat.message
        })
    } catch (error) {
        next(error)
    }
}

const AfficherDepartements = async (req, res, next) => {
    try {
        const resultat = await DepartementServices.AfficherDepartements();

        return res.status(200).json({
            success: resultat.success,
            resultat: resultat.resultat
        })
    } catch (error) {
        next(error)
    }
}

module.exports = { AddDepartements, AfficherDepartements }