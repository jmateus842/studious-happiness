const mysql = require('mysql2/promise');
const fs = require('fs').promises;
const path = require('path');
require('dotenv').config();

async function setupDatabase() {
    console.log('🚀 Iniciando configuración de la base de datos...\n');

    // Configuración para conectar sin especificar base de datos
    const config = {
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        port: process.env.DB_PORT || 3306
    };

    let connection;
    
    try {
        // Conectar a MySQL sin especificar base de datos
        console.log('📡 Conectando a MySQL...');
        connection = await mysql.createConnection(config);
        console.log('✅ Conexión a MySQL establecida correctamente\n');

        // Leer el archivo de esquema
        console.log('📖 Leyendo archivo de esquema...');
        const schemaPath = path.join(__dirname, 'schema.sql');
        const schemaContent = await fs.readFile(schemaPath, 'utf8');
        console.log('✅ Archivo de esquema leído correctamente\n');

        // Dividir el esquema en consultas individuales
        const queries = schemaContent
            .split(';')
            .map(query => query.trim())
            .filter(query => query.length > 0 && !query.startsWith('--'));

        // Ejecutar cada consulta
        console.log('🔨 Ejecutando consultas de configuración...');
        for (let i = 0; i < queries.length; i++) {
            const query = queries[i];
            if (query.trim()) {
                try {
                    // Manejar comandos especiales
                    if (query.toUpperCase().startsWith('CREATE DATABASE')) {
                        await connection.query(query);
                        console.log(`✅ Consulta ${i + 1} (CREATE DATABASE) ejecutada correctamente`);
                    } else if (query.toUpperCase().startsWith('USE')) {
                        await connection.query(query);
                        console.log(`✅ Consulta ${i + 1} (USE DATABASE) ejecutada correctamente`);
                    } else if (query.toUpperCase().startsWith('SHOW TABLES')) {
                        // Saltar esta consulta por ahora
                        console.log(`⏭️  Consulta ${i + 1} (SHOW TABLES) omitida`);
                    } else {
                        // Usar query() en lugar de execute() para comandos DDL
                        await connection.query(query);
                        console.log(`✅ Consulta ${i + 1} ejecutada correctamente`);
                    }
                } catch (error) {
                    if (error.code === 'ER_DB_CREATE_EXISTS') {
                        console.log(`⚠️  Base de datos ya existe (esto es normal)`);
                    } else if (error.code === 'ER_TABLE_EXISTS_ERROR') {
                        console.log(`⚠️  Tabla ya existe (esto es normal)`);
                    } else {
                        console.error(`❌ Error en consulta ${i + 1}:`, error.message);
                    }
                }
            }
        }

        // Verificar que las tablas se crearon correctamente
        console.log('\n🔍 Verificando estructura de la base de datos...');
        await connection.query('USE suscriptores_db');
        
        const [tables] = await connection.query('SHOW TABLES');
        console.log('📋 Tablas creadas:');
        tables.forEach(table => {
            console.log(`   - ${Object.values(table)[0]}`);
        });

        // Verificar estructura de las tablas principales
        console.log('\n📊 Estructura de la tabla suscriptores:');
        const [suscriptoresStructure] = await connection.query('DESCRIBE suscriptores');
        suscriptoresStructure.forEach(column => {
            console.log(`   - ${column.Field}: ${column.Type} ${column.Null === 'NO' ? 'NOT NULL' : ''} ${column.Key === 'PRI' ? 'PRIMARY KEY' : ''}`);
        });

        console.log('\n📊 Estructura de la tabla intereses:');
        const [interesesStructure] = await connection.query('DESCRIBE intereses');
        interesesStructure.forEach(column => {
            console.log(`   - ${column.Field}: ${column.Type} ${column.Null === 'NO' ? 'NOT NULL' : ''} ${column.Key === 'PRI' ? 'PRIMARY KEY' : ''}`);
        });

        console.log('\n📊 Estructura de la tabla suscriptor_intereses:');
        const [relacionStructure] = await connection.query('DESCRIBE suscriptor_intereses');
        relacionStructure.forEach(column => {
            console.log(`   - ${column.Field}: ${column.Type} ${column.Null === 'NO' ? 'NOT NULL' : ''} ${column.Key === 'PRI' ? 'PRIMARY KEY' : ''}`);
        });

        console.log('\n🎉 ¡Base de datos configurada exitosamente!');
        console.log('📝 Próximos pasos:');
        console.log('   1. Ejecutar: npm run seed (para poblar con datos iniciales)');
        console.log('   2. Ejecutar: npm run dev (para iniciar la aplicación)');

    } catch (error) {
        console.error('\n❌ Error durante la configuración:', error.message);
        console.log('\n🔧 Soluciones posibles:');
        console.log('   1. Verifica que MySQL esté instalado y ejecutándose');
        console.log('   2. Verifica las credenciales en el archivo .env');
        console.log('   3. Asegúrate de que el usuario tenga permisos para crear bases de datos');
        
        if (error.code === 'ECONNREFUSED') {
            console.log('   4. MySQL no está ejecutándose - inicia el servicio MySQL');
        }
        
        process.exit(1);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

// Ejecutar si se llama directamente
if (require.main === module) {
    setupDatabase();
}

module.exports = setupDatabase; 