const Interes = require('../models/Interes');

async function seedIntereses() {
    console.log('Iniciando seeder de intereses...');

    const intereses = [
        "Tecnologia",
        "Ciberseguridad", 
        "Desarrollo de Software",
        "Inteligencia Artificial",
        "Ciencia de Datos",
        "Blockchain",
        "Internet de las Cosas (IoT)",
        "Marketing Digital",
        "Videojuegos",
        "Finanzas y Criptomonedas"
    ];

    try {
        // Verificar si ya existen intereses
        const countInicial = await Interes.count();
        console.log(`Intereses existentes: ${countInicial}`);

        if (countInicial > 0) {
            console.log('Los intereses ya existen. Saltando seeder de intereses.');
            return;
        }

        // Crear cada interes
        for (const descripcion of intereses) {
            const interes = await Interes.create({ descripcion });
            console.log(`Interes creado: ${interes.descripcion} (ID: ${interes.id})`);
        }

        const countFinal = await Interes.count();
        console.log(`Seeder de intereses completado. Total: ${countFinal} intereses`);

    } catch (error) {
        console.error('Error en seeder de intereses:', error.message);
        throw error;
    }
}

module.exports = seedIntereses; 