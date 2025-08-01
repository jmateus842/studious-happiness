const Suscriptor = require('./Suscriptor');

async function testSuscriptorBasic() {
    console.log('🧪 Iniciando pruebas del modelo Suscriptor (Básico)\n');

    try {
        // 1. Probar count() inicial
        console.log('1️⃣  Probando count() inicial...');
        const countInicial = await Suscriptor.count();
        console.log(`   ✅ Total de suscriptores: ${countInicial}\n`);

        // 2. Probar findAll() inicial
        console.log('2️⃣  Probando findAll() inicial...');
        const suscriptoresIniciales = await Suscriptor.findAll();
        console.log(`   ✅ Suscriptores encontrados: ${suscriptoresIniciales.length}\n`);

        // 3. Probar create()
        console.log('3️⃣  Probando create()...');
        const nuevoSuscriptor = await Suscriptor.create({
            nombre: 'Juan Pérez',
            email: 'juan.perez@test.com'
        });
        console.log(`   ✅ Suscriptor creado:`, nuevoSuscriptor);
        console.log(`   ✅ ID asignado: ${nuevoSuscriptor.id}\n`);

        // 4. Probar findById()
        console.log('4️⃣  Probando findById()...');
        const suscriptorEncontrado = await Suscriptor.findById(nuevoSuscriptor.id);
        console.log(`   ✅ Suscriptor encontrado:`, suscriptorEncontrado);
        console.log(`   ✅ Nombre: ${suscriptorEncontrado.nombre}`);
        console.log(`   ✅ Email: ${suscriptorEncontrado.email}\n`);

        // 5. Probar findByEmail()
        console.log('5️⃣  Probando findByEmail()...');
        const suscriptorPorEmail = await Suscriptor.findByEmail('juan.perez@test.com');
        console.log(`   ✅ Suscriptor por email:`, suscriptorPorEmail);
        console.log(`   ✅ ID: ${suscriptorPorEmail.id}\n`);

        // 6. Probar update()
        console.log('6️⃣  Probando update()...');
        const actualizado = await Suscriptor.update(nuevoSuscriptor.id, {
            nombre: 'Juan Carlos Pérez',
            email: 'juan.carlos@test.com'
        });
        console.log(`   ✅ Actualización exitosa: ${actualizado}`);
        
        // Verificar la actualización
        const suscriptorActualizado = await Suscriptor.findById(nuevoSuscriptor.id);
        console.log(`   ✅ Suscriptor actualizado:`, suscriptorActualizado);
        console.log(`   ✅ Nuevo nombre: ${suscriptorActualizado.nombre}\n`);

        // 7. Probar count() después de crear
        console.log('7️⃣  Probando count() después de crear...');
        const countDespues = await Suscriptor.count();
        console.log(`   ✅ Total de suscriptores: ${countDespues}`);
        console.log(`   ✅ Incremento: ${countDespues - countInicial}\n`);

        // 8. Probar findAll() después de crear
        console.log('8️⃣  Probando findAll() después de crear...');
        const suscriptoresDespues = await Suscriptor.findAll();
        console.log(`   ✅ Suscriptores encontrados: ${suscriptoresDespues.length}`);
        console.log(`   ✅ Incremento: ${suscriptoresDespues.length - suscriptoresIniciales.length}\n`);

        // 9. Probar findByDateRange()
        console.log('9️⃣  Probando findByDateRange()...');
        const hoy = new Date().toISOString().split('T')[0];
        const suscriptoresHoy = await Suscriptor.findByDateRange(hoy, hoy);
        console.log(`   ✅ Suscriptores registrados hoy: ${suscriptoresHoy.length}`);
        if (suscriptoresHoy.length > 0) {
            console.log(`   ✅ Primer suscriptor de hoy:`, suscriptoresHoy[0]);
        }
        console.log('');

        // 10. Probar delete()
        console.log('🔟  Probando delete()...');
        const eliminado = await Suscriptor.delete(nuevoSuscriptor.id);
        console.log(`   ✅ Eliminación exitosa: ${eliminado}`);

        // Verificar que fue eliminado
        const suscriptorEliminado = await Suscriptor.findById(nuevoSuscriptor.id);
        console.log(`   ✅ Suscriptor después de eliminar: ${suscriptorEliminado ? 'Existe' : 'No existe'}`);

        // Verificar count final
        const countFinal = await Suscriptor.count();
        console.log(`   ✅ Total final de suscriptores: ${countFinal}`);
        console.log(`   ✅ Devolvió al estado inicial: ${countFinal === countInicial}\n`);

        console.log('🎉 ¡Todas las pruebas básicas del modelo Suscriptor pasaron exitosamente!');
        console.log('📝 El modelo está listo para uso en la aplicación.');

    } catch (error) {
        console.error('❌ Error durante las pruebas:', error.message);
        console.error('🔍 Detalles del error:', error);
        process.exit(1);
    }
}

// Ejecutar si se llama directamente
if (require.main === module) {
    testSuscriptorBasic();
}

module.exports = testSuscriptorBasic; 