const jwt = require("jsonwebtoken");

const verifyToken = async (req, res, next) => {

    const autHeaders = req.headers.authorization;

    if (!autHeaders) {
        return res.status(400).json({
            success: false,
            message: "token manquante"
        })
    };

    const token = autHeaders.split(" ")[1];

    try {
        const decoded = await jwt.verify(token, "SECRET_KEY");
        req.user = decoded;
        next();
    } catch (error) {
        next(error);
    }
}
module.exports = verifyToken;