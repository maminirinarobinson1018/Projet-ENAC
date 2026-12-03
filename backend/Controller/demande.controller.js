const DemandeService = require("../Service/demande.service");
const ActiviteService = require("../Service/activite.service");

const AjouterDemande = async (req, res, next) => {

    const { date_demande, departement_id, details } = req.body;

    //  console.log(req.user);

    const user_id = req.user.id;

    try {
        const resultat = await DemandeService.AjouterDemande(date_demande, departement_id, user_id, details);

        await ActiviteService.AjouterActivite("Création du demande", "demande", user_id);

        return res.status(201).json({
            success: resultat.success,
            message: resultat.message
        });
    } catch (error) {
        next(error);
        console.log(error);

    }
}

const AfficherDemande = async (req, res, next) => {

    const page = Number(req.query.page) || 1;
    const limit = 4;

    try {

        const resultat = await DemandeService.AfficherDemande(
            page,
            limit
        );

        return res.status(200).json({
            success: true,
            message: "Affichage avec succès",
            resultat
        });

    } catch (error) {
        next(error);
    }
};

const AfficherDemandeEnAttente = async (req, res, next) => {

    try {
        const resultat = await DemandeService.AfficherDemandeEnAttente();

        return res.status(200).json({
            success: true,
            resultat
        })
    } catch (error) {
        next(error)
    }
}


const FiltrerDemande = async (req, res, next) => {
    try {
        const { date_demande, status, page = 1, limit = 4 } = req.query;

        const result = await DemandeService.FiltrerDemande(
            date_demande,
            status,
            Number(page),
            Number(limit)
        );

        return res.status(200).json({
            success: true,
            resultat: result,
        });

    } catch (error) {
        next(error);
    }
};

module.exports = { AjouterDemande, AfficherDemande, AfficherDemandeEnAttente, FiltrerDemande };