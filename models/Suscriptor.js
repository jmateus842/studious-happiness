const { executeQuery } = require('../config/database');

class Suscriptor {
    /**
     * Formatear fecha para input type="date"
     */
    static formatDateForInput(date) {
        if (!date) return '';
        if (typeof date === 'string') {
            return date.split('T')[0];
        }
        if (date instanceof Date) {
            return date.toISOString().split('T')[0];
        }
        return '';
    }
    /**
     * Obtener todos los suscriptores
     */
    static async findAll() {
        try {
            const query = 'SELECT * FROM suscriptores ORDER BY fecha_registro DESC';
            const suscriptores = await executeQuery(query);
            return suscriptores;
        } catch (error) {
            console.error('Error en Suscriptor.findAll:', error.message);
            throw error;
        }
    }

    /**
     * Obtener suscriptor por ID
     */
    static async findById(id) {
        try {
            const query = 'SELECT * FROM suscriptores WHERE id = ?';
            const suscriptores = await executeQuery(query, [id]);
            if (suscriptores.length > 0) {
                const suscriptor = suscriptores[0];
                // Formatear fecha para input type="date"
                if (suscriptor.fecha_registro) {
                    suscriptor.fecha_registro_formatted = this.formatDateForInput(suscriptor.fecha_registro);
                }
                return suscriptor;
            }
            return null;
        } catch (error) {
            console.error('Error en Suscriptor.findById:', error.message);
            throw error;
        }
    }

    /**
     * Crear nuevo suscriptor
     */
    static async create(suscriptorData) {
        try {
            const { nombre, email } = suscriptorData;
            const query = 'INSERT INTO suscriptores (nombre, email) VALUES (?, ?)';
            const result = await executeQuery(query, [nombre, email]);
            return { id: result.insertId, nombre, email };
        } catch (error) {
            console.error('Error en Suscriptor.create:', error.message);
            throw error;
        }
    }

    /**
     * Actualizar suscriptor
     */
    static async update(id, suscriptorData) {
        try {
            const { nombre, email, fecha_suscripcion } = suscriptorData;
            const query = 'UPDATE suscriptores SET nombre = ?, email = ?, fecha_registro = ? WHERE id = ?';
            const result = await executeQuery(query, [nombre, email, fecha_suscripcion, id]);
            return result.affectedRows > 0;
        } catch (error) {
            console.error('Error en Suscriptor.update:', error.message);
            throw error;
        }
    }

    /**
     * Eliminar suscriptor
     */
    static async delete(id) {
        try {
            const query = 'DELETE FROM suscriptores WHERE id = ?';
            const result = await executeQuery(query, [id]);
            return result.affectedRows > 0;
        } catch (error) {
            console.error('Error en Suscriptor.delete:', error.message);
            throw error;
        }
    }

    /**
     * Buscar suscriptor por email
     */
    static async findByEmail(email) {
        try {
            const query = 'SELECT * FROM suscriptores WHERE email = ?';
            const suscriptores = await executeQuery(query, [email]);
            return suscriptores.length > 0 ? suscriptores[0] : null;
        } catch (error) {
            console.error('Error en Suscriptor.findByEmail:', error.message);
            throw error;
        }
    }

    /**
     * Obtener suscriptores por rango de fechas
     */
    static async findByDateRange(fechaInicio, fechaFin) {
        try {
            const query = 'SELECT * FROM suscriptores WHERE fecha_registro BETWEEN ? AND ? ORDER BY fecha_registro DESC';
            const suscriptores = await executeQuery(query, [fechaInicio, fechaFin]);
            return suscriptores;
        } catch (error) {
            console.error('Error en Suscriptor.findByDateRange:', error.message);
            throw error;
        }
    }

    /**
     * Contar total de suscriptores
     */
    static async count() {
        try {
            const query = 'SELECT COUNT(*) as total FROM suscriptores';
            const result = await executeQuery(query);
            return result[0].total;
        } catch (error) {
            console.error('Error en Suscriptor.count:', error.message);
            throw error;
        }
    }
}

module.exports = Suscriptor; 