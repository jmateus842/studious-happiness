const { executeQuery } = require('../config/database');

class Interes {
    /**
     * Obtener todos los intereses
     */
    static async findAll() {
        try {
            const query = 'SELECT * FROM intereses ORDER BY descripcion ASC';
            const intereses = await executeQuery(query);
            return intereses;
        } catch (error) {
            console.error('Error en Interes.findAll:', error.message);
            throw error;
        }
    }

    /**
     * Obtener interés por ID
     */
    static async findById(id) {
        try {
            const query = 'SELECT * FROM intereses WHERE id = ?';
            const intereses = await executeQuery(query, [id]);
            return intereses.length > 0 ? intereses[0] : null;
        } catch (error) {
            console.error('Error en Interes.findById:', error.message);
            throw error;
        }
    }

    /**
     * Crear nuevo interés
     */
    static async create(interesData) {
        try {
            const { descripcion } = interesData;
            const query = 'INSERT INTO intereses (descripcion) VALUES (?)';
            const result = await executeQuery(query, [descripcion]);
            return { id: result.insertId, descripcion };
        } catch (error) {
            console.error('Error en Interes.create:', error.message);
            throw error;
        }
    }

    /**
     * Actualizar interés
     */
    static async update(id, interesData) {
        try {
            const { descripcion } = interesData;
            const query = 'UPDATE intereses SET descripcion = ? WHERE id = ?';
            const result = await executeQuery(query, [descripcion, id]);
            return result.affectedRows > 0;
        } catch (error) {
            console.error('Error en Interes.update:', error.message);
            throw error;
        }
    }

    /**
     * Eliminar interés
     */
    static async delete(id) {
        try {
            const query = 'DELETE FROM intereses WHERE id = ?';
            const result = await executeQuery(query, [id]);
            return result.affectedRows > 0;
        } catch (error) {
            console.error('Error en Interes.delete:', error.message);
            throw error;
        }
    }

    /**
     * Buscar interés por descripción
     */
    static async findByDescripcion(descripcion) {
        try {
            const query = 'SELECT * FROM intereses WHERE descripcion = ?';
            const intereses = await executeQuery(query, [descripcion]);
            return intereses.length > 0 ? intereses[0] : null;
        } catch (error) {
            console.error('Error en Interes.findByDescripcion:', error.message);
            throw error;
        }
    }

    /**
     * Buscar intereses por texto (LIKE)
     */
    static async search(termino) {
        try {
            const query = 'SELECT * FROM intereses WHERE descripcion LIKE ? ORDER BY descripcion ASC';
            const intereses = await executeQuery(query, [`%${termino}%`]);
            return intereses;
        } catch (error) {
            console.error('Error en Interes.search:', error.message);
            throw error;
        }
    }

    /**
     * Contar total de intereses
     */
    static async count() {
        try {
            const query = 'SELECT COUNT(*) as total FROM intereses';
            const result = await executeQuery(query);
            return result[0].total;
        } catch (error) {
            console.error('Error en Interes.count:', error.message);
            throw error;
        }
    }
}

module.exports = Interes; 