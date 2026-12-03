
const pool = require("../Config/db");
const { google } = require("googleapis");

// 1. Maka ny contenu texte ao amin'ny email
const getEmailBody = (payload) => {
    let body = "";

    const extractBody = (part) => {
        if (!part) return;

        if (part.mimeType === "text/plain" && part.body?.data) {
            body += Buffer.from(
                part.body.data,
                "base64url"
            ).toString("utf-8");
        }

        if (part.parts) {
            part.parts.forEach(extractBody);
        }
    };

    extractBody(payload);
    return body;
};

// 2. Manadio ny valin'ny Directeur
const nettoyerReponse = (contenu) => {
    const texteNormalise = contenu
        .replace(/\r\n/g, "\n")
        .replace(/\n[ \t]*(?=écrit\s*:)/gi, " ");

    const lignes = texteNormalise.split("\n");
    const resultat = [];

    for (const ligne of lignes) {
        const texte = ligne.trim();

        if (
            /^Le .+ a écrit\s*:/i.test(texte) ||
            /^On .+ wrote\s*:/i.test(texte) ||
            /^-{2,}\s*Original Message\s*-{2,}$/i.test(texte)
        ) {
            break;
        }

        if (texte.startsWith(">")) {
            break;
        }

        resultat.push(ligne);
    }

    return resultat.join("\n").trim();
};

// 3. Mamantatra ny fanapahan-kevitry ny Directeur
const analyserReponse = (contenu) => {
    const reponse = nettoyerReponse(contenu)
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, " ");

    const numeroMatch = reponse.match(
        /proposition\s*(?:numero|n[°o]?)?\s*(\d+)/i
    );

    const numeroProposition = numeroMatch
        ? Number(numeroMatch[1])
        : null;

    const refuse =
        /\b(je refuse|refuse|je rejette|rejette|je ne valide pas|non valide|non)\b/i.test(reponse);

    const accepte =
        /\b(je valide|valide|j'accepte|j accepte|accepte|j'approuve|j approuve|approuve|ok)\b/i.test(reponse);

    if (accepte && refuse) {
        return {
            decision: "ambigue",
            numeroProposition
        };
    }

    if (refuse) {
        return {
            decision: "refusee",
            numeroProposition: null
        };
    }

    if (accepte) {
        return {
            decision: "acceptee",
            numeroProposition
        };
    }

    return {
        decision: "inconnue",
        numeroProposition: null
    };
};

// 4. Synchroniser les emails avec MySQL
const synchroniserEmails = async (userId) => {

    // Maka ny compte Gmail
    const [resultat] = await pool.execute(
        `SELECT email_google, refresh_token
         FROM google_tokens
         WHERE user_id = ?`,
        [userId]
    );

    if (resultat.length === 0) {
        throw new Error("Aucun compte Gmail connecté");
    }

    const { email_google, refresh_token } = resultat[0];

    // Créer le client OAuth2
    const auth = new google.auth.OAuth2(
        process.env.GOOGLE_CLIENT_ID,
        process.env.GOOGLE_CLIENT_SECRET,
        process.env.GOOGLE_REDIRECT_URI
    );

    auth.setCredentials({ refresh_token });

    // Créer le client Gmail
    const gmail = google.gmail({
        version: "v1",
        auth
    });

    const emailDirecteur = "nelsonedoaurd134@gmail.com";

    // Récupérer les emails du Directeur
    const response = await gmail.users.messages.list({
        userId: "me",
        q: `from:${emailDirecteur}`,
        maxResults: 10
    });

    const messages = response.data.messages || [];

    // Récupérer les détails des emails
    const emails = await Promise.all(
        messages.map(async (message) => {
            const detail = await gmail.users.messages.get({
                userId: "me",
                id: message.id,
                format: "full"
            });

            const headers = detail.data.payload.headers || [];

            const getHeader = (name) => {
                const header = headers.find(
                    item =>
                        item.name.toLowerCase() === name.toLowerCase()
                );

                return header ? header.value : null;
            };

            const from = getHeader("From");
            const subject = getHeader("Subject");

            const match = subject?.match(
                /\[DEMANDE-(\d+)\]/i
            );

            const demandeId = match
                ? Number(match[1])
                : null;

            const contenu = getEmailBody(detail.data.payload);
            const reponseDirecteur = nettoyerReponse(contenu);
            const analyse = analyserReponse(reponseDirecteur);

            const emailMatch = from?.match(
                /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i
            );

            const expediteur = emailMatch
                ? emailMatch[0].toLowerCase()
                : null;

            return {
                id: detail.data.id,
                threadId: detail.data.threadId,
                from,
                expediteur,
                expediteurAutorise: expediteur === emailDirecteur,
                subject,
                demandeId,
                date: getHeader("Date"),
                internalDate: Number(detail.data.internalDate),
                contenu,
                snippet: detail.data.snippet,
                reponseDirecteur,
                analyse
            };
        })
    );

    // Trier du plus récent au plus ancien
    emails.sort(
        (a, b) => b.internalDate - a.internalDate
    );

    // Traiter uniquement le dernier email de chaque demande
    const demandesTraitees = new Set();

    for (const email of emails) {
        const {
            demandeId,
            expediteurAutorise,
            analyse
        } = email;

        if (!demandeId || !expediteurAutorise) {
            continue;
        }

        if (demandesTraitees.has(demandeId)) {
            continue;
        }

        demandesTraitees.add(demandeId);

        let nouveauStatut = null;

        if (analyse.decision === "acceptee") {
            nouveauStatut = "validee";
        } else if (analyse.decision === "refusee") {
            nouveauStatut = "refusee";
        }

        if (!nouveauStatut) {
            continue;
        }

        const [miseAJour] = await pool.execute(
            `UPDATE demande_achat
             SET status = ?
             WHERE id = ?
             AND status = 'en_cours'`,
            [nouveauStatut, demandeId]
        );

        email.statutDemande = miseAJour.affectedRows > 0
            ? nouveauStatut
            : "Non modifié";
    }

    return {
        email_google,
        total: emails.length,
        resultat: emails
    };
};

module.exports = synchroniserEmails;
