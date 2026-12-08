function notFoundHandler(req, res, next) {
    const err = new Error(`The ${req.originalUrl} was not found.`);
    err.status = 404;
    next(err);
}

function finalErrorHandler(err, req, res, next) {
    const status = err.status || 500;

    res
        .status(status)
        .json({
            "error": true,
            "status": status,
            "message": status === 500 ?
                'Internal Server Error (Check Server Logs)' :
                err.message
        });
}

export {
    notFoundHandler,
    finalErrorHandler
};