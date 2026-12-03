
const Oauth2Client = require("../Config/authgoogle");
const jwt = require("jsonwebtoken");
const pool = require("../Config/db");
const { google } = require("googleapis");
const synchroniserEmails = require("../Service/gmail.service");

// Manomboka ny connexion Google

const GoogleLogin = (req, res, next) => {
    try {
        const userId = req.user.id;

        const state = jwt.sign(
            {
                userId,
                purpose: "google_oauth"
            },
            process.env.GOOGLE_STATE_SECRET,
            { expiresIn: "10m" }
        );

        const url = Oauth2Client.generateAuthUrl({
            access_type: "offline",
            prompt: "consent",
            state,
            scope: [
                "openid",
                "email",
                "profile",
                "https://www.googleapis.com/auth/gmail.readonly"
            ]
        });

        res.json({
            success: true,
            url
        });

    } catch (error) {
        next(error);
    }
};


// Callback Google

const GoogleCallback = async (req, res, next) => {
    try {
        const { code, state } = req.query;

        if (!code || !state) {
            return res.status(400).json({
                success: false,
                message: "Code ou state manquant"
            });
        }

        // Vérification du state
        const decoded = jwt.verify(
            state,
            process.env.GOOGLE_STATE_SECRET
        );

        if (decoded.purpose !== "google_oauth") {
            return res.status(403).json({
                success: false,
                message: "State invalide"
            });
        }

        const userId = decoded.userId;

        // Récupération des tokens Google
        const { tokens } = await Oauth2Client.getToken(code);

        if (!tokens.refresh_token) {
            return res.status(400).json({
                success: false,
                message: "Refresh token manquant. Réessayez la connexion Google."
            });
        }

        Oauth2Client.setCredentials(tokens);

        // Récupération de l'adresse Gmail
        const { data } = await Oauth2Client.request({
            url: "https://www.googleapis.com/oauth2/v2/userinfo"
        });

        // Vérification du rôle Responsable
        const [users] = await pool.execute(
            "SELECT id, role FROM users WHERE id = ?",
            [userId]
        );

        if (users.length === 0 || users[0].role !== "Responsable") {
            return res.status(403).json({
                success: false,
                message: "Seul le Responsable peut connecter Gmail"
            });
        }

        // Sauvegarde du refresh_token
        await pool.execute(
            `INSERT INTO google_tokens
                (user_id, email_google, refresh_token)
             VALUES (?, ?, ?)
             ON DUPLICATE KEY UPDATE
                email_google = VALUES(email_google),
                refresh_token = VALUES(refresh_token)`,
            [userId, data.email, tokens.refresh_token]
        );

        return res.status(200).send(`
            <h2>Connexion Gmail réussie !</h2>
            <p>Le compte ${data.email} est maintenant connecté.</p>
            <p>Vous pouvez retourner dans votre application.</p>
            <a href="http://localhost:5173/dashboard"> Retourner à la page d'accueil</a>
        `);

    } catch (error) {
        console.error("Erreur GoogleCallback :", error);
        next(error);
    }
};

const getEmailBody = (payload) => {
    let body = "";

    const extractBody = (part) => {
        if (!part) return;

        // Raha text/plain ilay partie
        if (part.mimeType === "text/plain" && part.body?.data) {
            body += Buffer.from(
                part.body.data,
                "base64url"
            ).toString("utf-8");
        }

        // Raha misy parties ao anatiny
        if (part.parts) {
            part.parts.forEach(extractBody);
        }
    };

    extractBody(payload);

    return body;
};


const nettoyerReponse = (contenu) => {
    const lignes = contenu.split(/\r?\n/);
    const resultat = [];

    for (const ligne of lignes) {
        const texte = ligne.trim();

        // Atsahatra rehefa manomboka ny ancien message
        if (
            /^Le .+ a écrit\s*:$/i.test(texte) ||
            /^On .+ wrote\s*:$/i.test(texte) ||
            /^-{2,}\s*Original Message\s*-{2,}$/i.test(texte)
        ) {
            break;
        }

        // Atsahatra koa raha citation
        if (texte.startsWith(">")) {
            break;
        }

        resultat.push(ligne);
    }

    return resultat.join("\n").trim();
};


const analyserReponse = (contenu) => {
    const reponse = nettoyerReponse(contenu)
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, " ");

    const numeroMatch = reponse.match(
        /(?:proposition|proposition numero|proposition n[°o]?)\s*(\d+)|(?:^|\s)(\d+)\s*$/
    );

    const numeroProposition = numeroMatch
        ? Number(numeroMatch[1] || numeroMatch[2])
        : null;

    const accepte =
        /\b(je valide|valide|j'accepte|accepte|j'approuve|ok|approuve)\b/i.test(reponse);

    const refuse =
        /\b(je refuse|refuse|je rejette|rejette|non)\b/i.test(reponse);

    if (accepte && refuse) {
        return {
            decision: "ambigue",
            numeroProposition
        };
    }

    if (accepte) {
        return {
            decision: "acceptee",
            numeroProposition
        };
    }

    if (refuse) {
        return {
            decision: "refusee",
            numeroProposition: null
        };
    }

    return {
        decision: "inconnue",
        numeroProposition: null
    };
};




// Maka ny mailaka ao amin'ny Gmail



const GetEmails = async (req, res, next) => {
    try {
        const resultat = await synchroniserEmails(req.user.id);

        return res.status(200).json({
            success: true,
            ...resultat
        });

    } catch (error) {
        console.error("Erreur GetEmails :", error);
        next(error);
    }
};

module.exports = {
    GoogleLogin,
    GoogleCallback,
    GetEmails
};
