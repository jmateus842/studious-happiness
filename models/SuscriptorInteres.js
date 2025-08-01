const { executeQuery } = require('../config/database');

class SuscriptorInteres {
    /**
     * Asignar un interés a un suscriptor
     */
    static async assignInteres(suscriptorId, interesId) {
        try {
            const query = 'INSERT INTO suscriptor_intereses (suscriptores_id, intereses_id) VALUES (?, ?)';
            const result = await executeQuery(query, [suscriptorId, interesId]);
            return result.affectedRows > 0;
        } catch (error) {
            console.error('Error en SuscriptorInteres.assignInteres:', error.message);
            throw error;
        }
    }

    /**
     * Remover un interés de un suscriptor
     */
    static async removeInteres(suscriptorId, interesId) {
        try {
            const query = 'DELETE FROM suscriptor_intereses WHERE suscriptores_id = ? AND intereses_id = ?';
            const result = await executeQuery(query, [suscriptorId, interesId]);
            return result.affectedRows > 0;
        } catch (error) {
            console.error('Error en SuscriptorInteres.removeInteres:', error.message);
            throw error;
        }
    }

    /**
     * Obtener todos los intereses de un suscriptor
     */
    static async getInteresesBySuscriptor(suscriptorId) {
        try {
            const query = `
                SELECT i.id, i.descripcion 
                FROM intereses i 
                INNER JOIN suscriptor_intereses si ON i.id = si.intereses_id 
                WHERE si.suscriptores_id = ?
                ORDER BY i.descripcion ASC
            `;
            const intereses = await executeQuery(query, [suscriptorId]);
            return intereses;
        } catch (error) {
            console.error('Error en SuscriptorInteres.getInteresesBySuscriptor:', error.message);
            throw error;
        }
    }

    /**
     * Obtener todos los suscriptores de un interés
     */
    static async getSuscriptoresByInteres(interesId) {
        try {
            const query = `
                SELECT s.id, s.nombre, s.email, s.fecha_registro 
                FROM suscriptores s 
                INNER JOIN suscriptor_intereses si ON s.id = si.suscriptores_id 
                WHERE si.intereses_id = ?
                ORDER BY s.fecha_registro DESC
            `;
            const suscriptores = await executeQuery(query, [interesId]);
            return suscriptores;
        } catch (error) {
            console.error('Error en SuscriptorInteres.getSuscriptoresByInteres:', error.message);
            throw error;
        }
    }

    /**
     * Verificar si un suscriptor tiene un interés específico
     */
    static async hasInteres(suscriptorId, interesId) {
        try {
            const query = 'SELECT COUNT(*) as count FROM suscriptor_intereses WHERE suscriptores_id = ? AND intereses_id = ?';
            const result = await executeQuery(query, [suscriptorId, interesId]);
            return result[0].count > 0;
        } catch (error) {
            console.error('Error en SuscriptorInteres.hasInteres:', error.message);
            throw error;
        }
    }

    /**
     * Obtener suscriptor con sus intereses (JOIN simple)
     */
    static async getSuscriptorWithIntereses(suscriptorId) {
        try {
            // Primero obtener el suscriptor
            const suscriptorQuery = 'SELECT * FROM suscriptores WHERE id = ?';
            const suscriptores = await executeQuery(suscriptorQuery, [suscriptorId]);
            
            if (suscriptores.length === 0) {
                return null;
            }

            const suscriptor = suscriptores[0];

            // Luego obtener sus intereses
            const intereses = await this.getInteresesBySuscriptor(suscriptorId);

            return {
                ...suscriptor,
                intereses: intereses
            };
        } catch (error) {
            console.error('Error en SuscriptorInteres.getSuscriptorWithIntereses:', error.message);
            throw error;
        }
    }

    /**
     * Contar cuántos suscriptores tienen un interés específico
     */
    static async countSuscriptoresByInteres(interesId) {
        try {
            const query = 'SELECT COUNT(*) as total FROM suscriptor_intereses WHERE intereses_id = ?';
            const result = await executeQuery(query, [interesId]);
            return result[0].total;
        } catch (error) {
            console.error('Error en SuscriptorInteres.countSuscriptoresByInteres:', error.message);
            throw error;
        }
    }

    /**
     * Contar cuántos intereses tiene un suscriptor
     */
    static async countInteresesBySuscriptor(suscriptorId) {
        try {
            const query = 'SELECT COUNT(*) as total FROM suscriptor_intereses WHERE suscriptores_id = ?';
            const result = await executeQuery(query, [suscriptorId]);
            return result[0].total;
        } catch (error) {
            console.error('Error en SuscriptorInteres.countInteresesBySuscriptor:', error.message);
            throw error;
        }
    }

    /**
     * Remover todos los intereses de un suscriptor
     */
    static async removeAllInteresesBySuscriptor(suscriptorId) {
        try {
            const query = 'DELETE FROM suscriptor_intereses WHERE suscriptores_id = ?';
            const result = await executeQuery(query, [suscriptorId]);
            return result.affectedRows;
        } catch (error) {
            console.error('Error en SuscriptorInteres.removeAllInteresesBySuscriptor:', error.message);
            throw error;
        }
    }

    /**
     * Contar todas las asignaciones de intereses
     */
    static async countAllAsignaciones() {
        try {
            const query = 'SELECT COUNT(*) as total FROM suscriptor_intereses';
            const result = await executeQuery(query);
            return result[0].total;
        } catch (error) {
            console.error('Error en SuscriptorInteres.countAllAsignaciones:', error.message);
            throw error;
        }
    }
}

module.exports = SuscriptorInteres; 