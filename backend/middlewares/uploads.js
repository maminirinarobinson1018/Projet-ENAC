const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
    destination: (req, file, cd) => {
        cd(null, "uploads")
    },
    filename: (req, files, cb) => {
        const uniqueName = Date.now() + path.extname(files.originalname)

        cb(null, uniqueName);
    }
})

module.exports = multer({ storage });