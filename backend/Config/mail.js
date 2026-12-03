const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    family: 4,
    port: 465,
    secure: true,
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
    }
})

module.exports = transporter;