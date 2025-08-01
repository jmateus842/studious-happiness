const Suscriptor = require('../models/Suscriptor');

async function seedSuscriptores() {
    console.log('Iniciando seeder de suscriptores...');

    const suscriptores = [
        {
            nombre: 'Ana Garcia',
            email: 'ana.garcia@email.com'
        },
        {
            nombre: 'Carlos Rodriguez',
            email: 'carlos.rodriguez@email.com'
        },
        {
            nombre: 'Maria Lopez',
            email: 'maria.lopez@email.com'
        }
    ];

    try {
        // Verificar si ya existen suscriptores
        const countInicial = await Suscriptor.count();
        console.log(`Suscriptores existentes: ${countInicial}`);

        if (countInicial > 0) {
            console.log('Los suscriptores ya existen. Saltando seeder de suscriptores.');
            return;
        }

        // Crear cada suscriptor
        for (const suscriptorData of suscriptores) {
            const suscriptor = await Suscriptor.create(suscriptorData);
            console.log(`Suscriptor creado: ${suscriptor.nombre} (ID: ${suscriptor.id})`);
        }

        const countFinal = await Suscriptor.count();
        console.log(`Seeder de suscriptores completado. Total: ${countFinal} suscriptores`);

    } catch (error) {
        console.error('Error en seeder de suscriptores:', error.message);
        throw error;
    }
}

module.exports = seedSuscriptores; 