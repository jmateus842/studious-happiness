const SuscriptorInteres = require('../models/SuscriptorInteres');
const Suscriptor = require('../models/Suscriptor');
const Interes = require('../models/Interes');

async function seedAsignaciones() {
    console.log('Iniciando seeder de asignaciones de intereses...');

    try {
        // Obtener todos los suscriptores
        const suscriptores = await Suscriptor.findAll();
        console.log(`Suscriptores encontrados: ${suscriptores.length}`);

        // Obtener todos los intereses
        const intereses = await Interes.findAll();
        console.log(`Intereses encontrados: ${intereses.length}`);

        if (suscriptores.length === 0 || intereses.length === 0) {
            console.log('No hay suscriptores o intereses para asignar. Saltando asignaciones.');
            return;
        }

        // Definir asignaciones de intereses por suscriptor
        const asignaciones = [
            // Ana Garcia - Tecnologia, Ciberseguridad, Desarrollo de Software
            { suscriptorId: 2, interesIds: [1, 2, 3] },
            // Carlos Rodriguez - Inteligencia Artificial, Ciencia de Datos, Blockchain
            { suscriptorId: 3, interesIds: [4, 5, 6] },
            // Maria Lopez - Marketing Digital, Videojuegos, Finanzas y Criptomonedas
            { suscriptorId: 4, interesIds: [8, 9, 10] }
        ];

        let totalAsignaciones = 0;

        // Realizar asignaciones
        for (const asignacion of asignaciones) {
            const suscriptor = suscriptores.find(s => s.id === asignacion.suscriptorId);
            
            if (!suscriptor) {
                console.log(`Suscriptor con ID ${asignacion.suscriptorId} no encontrado. Saltando.`);
                continue;
            }

            for (const interesId of asignacion.interesIds) {
                const interes = intereses.find(i => i.id === interesId);
                
                if (!interes) {
                    console.log(`Interes con ID ${interesId} no encontrado. Saltando.`);
                    continue;
                }

                // Verificar si ya existe la asignacion
                const yaExiste = await SuscriptorInteres.hasInteres(suscriptor.id, interes.id);
                
                if (!yaExiste) {
                    await SuscriptorInteres.assignInteres(suscriptor.id, interes.id);
                    console.log(`Asignado: ${suscriptor.nombre} -> ${interes.descripcion}`);
                    totalAsignaciones++;
                } else {
                    console.log(`Ya existe: ${suscriptor.nombre} -> ${interes.descripcion}`);
                }
            }
        }

        console.log(`Seeder de asignaciones completado. Total asignaciones: ${totalAsignaciones}`);

    } catch (error) {
        console.error('Error en seeder de asignaciones:', error.message);
        throw error;
    }
}

module.exports = seedAsignaciones; 