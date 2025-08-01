const seedIntereses = require('./intereses-seeder');
const seedSuscriptores = require('./suscriptores-seeder');
const seedAsignaciones = require('./asignar-intereses-seeder');

async function runAllSeeders() {
    console.log('Iniciando ejecucion de todos los seeders...\n');

    try {
        // 1. Ejecutar seeder de intereses primero
        console.log('=== PASO 1: Seeder de Intereses ===');
        await seedIntereses();
        console.log('');

        // 2. Ejecutar seeder de suscriptores
        console.log('=== PASO 2: Seeder de Suscriptores ===');
        await seedSuscriptores();
        console.log('');

        // 3. Ejecutar seeder de asignaciones
        console.log('=== PASO 3: Seeder de Asignaciones ===');
        await seedAsignaciones();
        console.log('');

        console.log('Todos los seeders se ejecutaron exitosamente!');
        console.log('La base de datos esta lista para usar.');

    } catch (error) {
        console.error('Error durante la ejecucion de seeders:', error.message);
        console.error('Detalles del error:', error);
        process.exit(1);
    }
}

// Ejecutar si se llama directamente
if (require.main === module) {
    runAllSeeders();
}

module.exports = runAllSeeders; 