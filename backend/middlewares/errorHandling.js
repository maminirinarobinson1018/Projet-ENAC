const ErrorHandling = (err, req, res, next) => {
    return res.status(err.status || 500).json({
        success: false,
        message: err.message
    })
}

module.exports = ErrorHandling;