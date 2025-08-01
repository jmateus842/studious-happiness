const express = require('express');
const router = express.Router();
const Suscriptor = require('../models/Suscriptor');
const SuscriptorInteres = require('../models/SuscriptorInteres');

// GET - Listar todos los suscriptores
router.get('/', async (req, res) => {
    try {
        const suscriptores = await Suscriptor.findAll();
        res.render('suscriptores/index', {
            title: 'Lista de Suscriptores',
            suscriptores: suscriptores,
            message: req.query.message || null
        });
    } catch (error) {
        console.error('Error al obtener suscriptores:', error);
        res.render('suscriptores/index', {
            title: 'Lista de Suscriptores',
            suscriptores: [],
            message: 'Error al cargar los suscriptores'
        });
    }
});

// GET - Mostrar formulario para crear suscriptor (alias: /nuevo)
router.get('/nuevo', async (req, res) => {
    // Redirigir a la ruta /crear
    res.redirect('/suscriptores/crear');
});

// GET - Mostrar formulario para crear suscriptor
router.get('/crear', async (req, res) => {
    try {
        const Interes = require('../models/Interes');
        const intereses = await Interes.findAll();
        res.render('suscriptores/crear', {
            title: 'Crear Nuevo Suscriptor',
            intereses: intereses
        });
    } catch (error) {
        console.error('Error al cargar intereses:', error);
        res.redirect('/suscriptores?message=Error al cargar intereses');
    }
});

// POST - Crear nuevo suscriptor
router.post('/', async (req, res) => {
    try {
        const { nombre, email, fecha_suscripcion, intereses } = req.body;
        
        // Validar datos requeridos
        if (!nombre || !email || !fecha_suscripcion) {
            return res.redirect('/suscriptores/crear?message=Datos incompletos');
        }

        // Crear suscriptor
        const nuevoSuscriptor = await Suscriptor.create({
            nombre: nombre,
            email: email,
            fecha_suscripcion: fecha_suscripcion
        });

        // Asignar intereses si se proporcionaron
        if (intereses && Array.isArray(intereses)) {
            for (const interesId of intereses) {
                await SuscriptorInteres.assignInteres(nuevoSuscriptor.id, interesId);
            }
        }

        res.redirect('/suscriptores?message=Suscriptor creado exitosamente');
    } catch (error) {
        console.error('Error al crear suscriptor:', error);
        res.redirect('/suscriptores/crear?message=Error al crear suscriptor');
    }
});

// GET - Buscar suscriptores (redirige a buscar por fechas)
router.get('/buscar', async (req, res) => {
    // Redirigir a la ruta de búsqueda por fechas
    res.redirect('/suscriptores/buscar/fechas');
});

// GET - Buscar suscriptores por rango de fechas
router.get('/buscar/fechas', async (req, res) => {
    try {
        const { fecha_inicio, fecha_fin } = req.query;
        
        if (!fecha_inicio || !fecha_fin) {
            return res.render('suscriptores/buscar', {
                title: 'Buscar Suscriptores por Fecha',
                suscriptores: [],
                fecha_inicio: '',
                fecha_fin: ''
            });
        }

        const suscriptores = await Suscriptor.findByDateRange(fecha_inicio, fecha_fin);
        res.render('suscriptores/buscar', {
            title: 'Buscar Suscriptores por Fecha',
            suscriptores: suscriptores,
            fecha_inicio: fecha_inicio,
            fecha_fin: fecha_fin
        });
    } catch (error) {
        console.error('Error al buscar suscriptores:', error);
        res.render('suscriptores/buscar', {
            title: 'Buscar Suscriptores por Fecha',
            suscriptores: [],
            fecha_inicio: req.query.fecha_inicio || '',
            fecha_fin: req.query.fecha_fin || '',
            message: 'Error al buscar suscriptores'
        });
    }
});

// GET - Mostrar suscriptor por ID
router.get('/:id', async (req, res) => {
    try {
        const suscriptor = await Suscriptor.findById(req.params.id);
        if (!suscriptor) {
            return res.redirect('/suscriptores?message=Suscriptor no encontrado');
        }

        const intereses = await SuscriptorInteres.getInteresesBySuscriptor(req.params.id);
        res.render('suscriptores/ver', {
            title: `Suscriptor: ${suscriptor.nombre}`,
            suscriptor: suscriptor,
            intereses: intereses
        });
    } catch (error) {
        console.error('Error al obtener suscriptor:', error);
        res.redirect('/suscriptores?message=Error al cargar suscriptor');
    }
});

// GET - Mostrar formulario para editar suscriptor
router.get('/:id/editar', async (req, res) => {
    try {
        const suscriptor = await Suscriptor.findById(req.params.id);
        if (!suscriptor) {
            return res.redirect('/suscriptores?message=Suscriptor no encontrado');
        }

        const Interes = require('../models/Interes');
        const todosIntereses = await Interes.findAll();
        const interesesAsignados = await SuscriptorInteres.getInteresesBySuscriptor(req.params.id);
        const interesesAsignadosIds = interesesAsignados.map(i => i.id);

        res.render('suscriptores/editar', {
            title: `Editar Suscriptor: ${suscriptor.nombre}`,
            suscriptor: suscriptor,
            todosIntereses: todosIntereses,
            interesesAsignadosIds: interesesAsignadosIds
        });
    } catch (error) {
        console.error('Error al cargar suscriptor para editar:', error);
        res.redirect('/suscriptores?message=Error al cargar suscriptor');
    }
});

// PUT - Actualizar suscriptor
router.put('/:id', async (req, res) => {
    try {
        const { nombre, email, fecha_suscripcion, intereses } = req.body;
        
        // Validar datos requeridos
        if (!nombre || !email || !fecha_suscripcion) {
            return res.redirect(`/suscriptores/${req.params.id}/editar?message=Datos incompletos`);
        }

        // Actualizar suscriptor
        await Suscriptor.update(req.params.id, {
            nombre: nombre,
            email: email,
            fecha_suscripcion: fecha_suscripcion
        });

        // Actualizar intereses
        if (intereses && Array.isArray(intereses)) {
            // Remover todos los intereses actuales
            await SuscriptorInteres.removeAllInteresesBySuscriptor(req.params.id);
            
            // Asignar los nuevos intereses
            for (const interesId of intereses) {
                await SuscriptorInteres.assignInteres(req.params.id, interesId);
            }
        }

        res.redirect('/suscriptores?message=Suscriptor actualizado exitosamente');
    } catch (error) {
        console.error('Error al actualizar suscriptor:', error);
        res.redirect(`/suscriptores/${req.params.id}/editar?message=Error al actualizar suscriptor`);
    }
});

// DELETE - Eliminar suscriptor
router.delete('/:id', async (req, res) => {
    try {
        await Suscriptor.delete(req.params.id);
        res.redirect('/suscriptores?message=Suscriptor eliminado exitosamente');
    } catch (error) {
        console.error('Error al eliminar suscriptor:', error);
        res.redirect('/suscriptores?message=Error al eliminar suscriptor');
    }
});

module.exports = router; 