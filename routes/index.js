const express = require('express');
const router = express.Router();

// Importar rutas
const suscriptoresRoutes = require('./suscriptores');
const interesesRoutes = require('./intereses');

// Configurar rutas
router.use('/suscriptores', suscriptoresRoutes);
router.use('/intereses', interesesRoutes);

// Ruta principal
router.get('/', async (req, res) => {
    try {
        // Importar modelos
        const Suscriptor = require('../models/Suscriptor');
        const Interes = require('../models/Interes');
        const SuscriptorInteres = require('../models/SuscriptorInteres');

        // Obtener estadísticas del sistema
        const totalSuscriptores = await Suscriptor.count();
        const totalIntereses = await Interes.count();
        const totalAsignaciones = await SuscriptorInteres.countAllAsignaciones();

        res.render('index', { 
            title: 'Sistema de Gestion de Suscriptores',
            message: 'Bienvenido al sistema de gestion de suscriptores e intereses',
            totalSuscriptores: totalSuscriptores,
            totalIntereses: totalIntereses,
            totalAsignaciones: totalAsignaciones
        });
    } catch (error) {
        console.error('Error al cargar estadísticas:', error);
        // En caso de error, mostrar valores por defecto
        res.render('index', { 
            title: 'Sistema de Gestion de Suscriptores',
            message: 'Bienvenido al sistema de gestion de suscriptores e intereses',
            totalSuscriptores: 0,
            totalIntereses: 10,
            totalAsignaciones: 0
        });
    }
});

module.exports = router; 