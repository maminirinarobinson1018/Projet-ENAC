const db = require("../Config/db");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const Register = async (nom, prenom, email, password, role, departement_id) => {

    const [ExistEmail] = await db.query("SELECT*FROM users WHERE email=?", [email]);

    if (ExistEmail.length > 0) {
        return {
            success: false,
            message: "Email déja utilisé"
        }
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const sql = "INSERT INTO users(nom,prenom,email,password, role, departement_id) VALUES (?,?,?,?,?,?)"

    const [users] = await db.query(sql, [nom, prenom, email, hashPassword, role, departement_id]);

    return {
        success: true,
        message: "Utilisateur crée avec succès"
    }
}

const Login = async (email, password) => {

    const [ExistEmail] = await db.query("SELECT*FROM users WHERE email=?", [email]);

    if (ExistEmail.length <= 0) {
        return {
            success: false,
            message: "Email introuvable"
        }
    }
    const user = ExistEmail[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return {
            success: false,
            message: "Mot de passe incorrect"
        }
    }

    const token = await jwt.sign({
        id: user.id,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        role: user.role,
        departement: user.departement_id
    }, "SECRET_KEY", {
        expiresIn: "1h"
    });

    return {
        success: true,
        message: "Connexion réussie",
        token: token,
        role: user.role
    }
}

module.exports = { Login, Register };