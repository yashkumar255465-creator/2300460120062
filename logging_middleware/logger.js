function logger(req, res, next) {
    const time = new Date().toISOString();

    process.stdout.write(
        `[${time}] ${req.method} ${req.originalUrl}\n`
    );

    next();
}

module.exports = logger;