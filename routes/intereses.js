const express = require('express');
const router = express.Router();
const Interes = require('../models/Interes');
const SuscriptorInteres = require('../models/SuscriptorInteres');

// GET - Listar todos los intereses
router.get('/', async (req, res) => {
    try {
        const intereses = await Interes.findAll();
        res.render('intereses/index', {
            title: 'Lista de Intereses',
            intereses: intereses,
            message: req.query.message || null
        });
    } catch (error) {
        console.error('Error al obtener intereses:', error);
        res.render('intereses/index', {
            title: 'Lista de Intereses',
            intereses: [],
            message: 'Error al cargar los intereses'
        });
    }
});

// GET - Mostrar formulario para crear interes
router.get('/crear', (req, res) => {
    res.render('intereses/crear', {
        title: 'Crear Nuevo Interes'
    });
});

// POST - Crear nuevo interes
router.post('/', async (req, res) => {
    try {
        const { descripcion } = req.body;
        
        // Validar datos requeridos
        if (!descripcion || descripcion.trim() === '') {
            return res.redirect('/intereses/crear?message=Descripcion es requerida');
        }

        // Crear interes
        await Interes.create({
            descripcion: descripcion.trim()
        });

        res.redirect('/intereses?message=Interes creado exitosamente');
    } catch (error) {
        console.error('Error al crear interes:', error);
        res.redirect('/intereses/crear?message=Error al crear interes');
    }
});

// GET - Mostrar interes por ID
router.get('/:id', async (req, res) => {
    try {
        const interes = await Interes.findById(req.params.id);
        if (!interes) {
            return res.redirect('/intereses?message=Interes no encontrado');
        }

        const suscriptores = await SuscriptorInteres.getSuscriptoresByInteres(req.params.id);
        res.render('intereses/ver', {
            title: `Interes: ${interes.descripcion}`,
            interes: interes,
            suscriptores: suscriptores
        });
    } catch (error) {
        console.error('Error al obtener interes:', error);
        res.redirect('/intereses?message=Error al cargar interes');
    }
});

// GET - Mostrar formulario para editar interes
router.get('/:id/editar', async (req, res) => {
    try {
        const interes = await Interes.findById(req.params.id);
        if (!interes) {
            return res.redirect('/intereses?message=Interes no encontrado');
        }

        res.render('intereses/editar', {
            title: `Editar Interes: ${interes.descripcion}`,
            interes: interes
        });
    } catch (error) {
        console.error('Error al cargar interes para editar:', error);
        res.redirect('/intereses?message=Error al cargar interes');
    }
});

// PUT - Actualizar interes
router.put('/:id', async (req, res) => {
    try {
        const { descripcion } = req.body;
        
        // Validar datos requeridos
        if (!descripcion || descripcion.trim() === '') {
            return res.redirect(`/intereses/${req.params.id}/editar?message=Descripcion es requerida`);
        }

        // Actualizar interes
        await Interes.update(req.params.id, {
            descripcion: descripcion.trim()
        });

        res.redirect('/intereses?message=Interes actualizado exitosamente');
    } catch (error) {
        console.error('Error al actualizar interes:', error);
        res.redirect(`/intereses/${req.params.id}/editar?message=Error al actualizar interes`);
    }
});

// DELETE - Eliminar interes
router.delete('/:id', async (req, res) => {
    try {
        await Interes.delete(req.params.id);
        res.redirect('/intereses?message=Interes eliminado exitosamente');
    } catch (error) {
        console.error('Error al eliminar interes:', error);
        res.redirect('/intereses?message=Error al eliminar interes');
    }
});

// GET - Buscar intereses por descripcion
router.get('/buscar/descripcion', async (req, res) => {
    try {
        const { q } = req.query;
        
        if (!q || q.trim() === '') {
            return res.render('intereses/buscar', {
                title: 'Buscar Intereses',
                intereses: [],
                query: ''
            });
        }

        const intereses = await Interes.search(q.trim());
        res.render('intereses/buscar', {
            title: 'Buscar Intereses',
            intereses: intereses,
            query: q
        });
    } catch (error) {
        console.error('Error al buscar intereses:', error);
        res.render('intereses/buscar', {
            title: 'Buscar Intereses',
            intereses: [],
            query: req.query.q || '',
            message: 'Error al buscar intereses'
        });
    }
});

module.exports = router; 