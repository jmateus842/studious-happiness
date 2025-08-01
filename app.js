const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const expressLayouts = require('express-ejs-layouts');
const methodOverride = require('./middleware/method-override');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride);

// Configurar motor de vistas EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Configurar layouts EJS
app.use(expressLayouts);
app.set('layout', 'layouts/main');

// Servir archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Importar y usar rutas
const routes = require('./routes');
app.use('/', routes);

// Manejo de errores 404
app.use((req, res) => {
    res.status(404).render('error', { 
        title: 'Página no encontrada',
        message: 'La página que buscas no existe'
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📁 Directorio de vistas: ${path.join(__dirname, 'views')}`);
    console.log(`📁 Archivos estáticos: ${path.join(__dirname, 'public')}`);
});

module.exports = app; 