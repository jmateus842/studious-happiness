const { testConnection, executeQuery } = require('./database');

async function testDatabaseConnection() {
    console.log('🔍 Probando conexión a la base de datos...\n');

    try {
        // Probar conexión básica
        const isConnected = await testConnection();
        
        if (isConnected) {
            console.log('✅ Conexión exitosa a MySQL\n');
            
            // Probar consulta simple
            console.log('🔍 Probando consulta simple...');
            const result = await executeQuery('SELECT 1 as test');
            console.log('✅ Consulta de prueba exitosa:', result[0]);
            
            // Verificar si la base de datos existe
            console.log('\n🔍 Verificando base de datos...');
            const databases = await executeQuery('SHOW DATABASES LIKE "suscriptores_db"');
            
            if (databases.length > 0) {
                console.log('✅ Base de datos "suscriptores_db" encontrada');
                
                // Verificar tablas
                console.log('\n🔍 Verificando tablas...');
                const tables = await executeQuery('SHOW TABLES');
                console.log('📋 Tablas encontradas:');
                tables.forEach(table => {
                    console.log(`   - ${Object.values(table)[0]}`);
                });
                
                console.log('\n🎉 ¡Todo está configurado correctamente!');
                console.log('📝 Puedes continuar con: npm run dev');
                
            } else {
                console.log('⚠️  Base de datos "suscriptores_db" no encontrada');
                console.log('📝 Ejecuta: npm run setup-db');
            }
            
        } else {
            console.log('❌ No se pudo conectar a la base de datos');
        }
        
    } catch (error) {
        console.error('❌ Error durante la prueba:', error.message);
        console.log('\n🔧 Posibles soluciones:');
        console.log('   1. Verifica que MySQL esté instalado y ejecutándose');
        console.log('   2. Verifica las credenciales en .env');
        console.log('   3. Asegúrate de que el puerto 3306 esté disponible');
    }
}

// Ejecutar si se llama directamente
if (require.main === module) {
    testDatabaseConnection();
}

module.exports = testDatabaseConnection; 