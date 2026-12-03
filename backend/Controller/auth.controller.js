const AuthService = require("../Service/auth.service")

const Register = async (req, res, next) => {
    const { nom, prenom, email, password, role, departement_id } = req.body;

    try {
        const resultat = await AuthService.Register(nom, prenom, email, password, role, departement_id);

        if (resultat.success === false) {
            return res.status(400).json({
                success: resultat.success,
                message: resultat.message
            })
        }

        return res.status(201).json({
            success: resultat.success,
            message: resultat.message
        })
    } catch (error) {
        next(error)
    }
}

const Login = async (req, res, next) => {
    const { email, password } = req.body;

    try {
        const resultat = await AuthService.Login(email, password);

        if (resultat.success === false) {
            return res.status(400).json({
                success: resultat.success,
                message: resultat.message
            })
        }

        return res.status(200).json({
            success: resultat.success,
            message: resultat.message,
            token: resultat.token,
            role: resultat.role
        })
    } catch (error) {
        next(error)
    }
}
module.exports = { Login, Register };