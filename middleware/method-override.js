/**
 * Middleware para permitir métodos PUT y DELETE en formularios HTML
 * Usa un campo hidden _method para simular estos métodos
 */
function methodOverride(req, res, next) {
    if (req.body && req.body._method) {
        req.method = req.body._method.toUpperCase();
        delete req.body._method;
    }
    next();
}

module.exports = methodOverride; 