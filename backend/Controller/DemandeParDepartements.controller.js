const AppService = require("../Service/DemandeParDepartements.service");

const DemandeDepartements = async (req, res, next) => {

    try {
        const result = await AppService.DemandeParDepartements();

        return res.status(200).json({
            success: result.success,
            resultat: result.resultat
        })
    } catch (error) {
        next(error)
    }
}

const GraphiquePieChart = async (req, res, next) => {

    try {
        const result = await AppService.GraphiquePieChart();

        return res.status(200).json({
            success: result.success,
            resultat: result.resultat
        })
    } catch (error) {
        next(error)
    }
}

module.exports = { DemandeDepartements, GraphiquePieChart };