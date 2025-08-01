const mysql = require('mysql2/promise');
require('dotenv').config();

async function setupDatabaseSimple() {
    console.log('🚀 Iniciando configuración simple de la base de datos...\n');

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

        // 1. Crear la base de datos
        console.log('🔨 Creando base de datos...');
        await connection.query('CREATE DATABASE IF NOT EXISTS suscriptores_db');
        console.log('✅ Base de datos creada correctamente');

        // 2. Usar la base de datos
        console.log('📂 Cambiando a la base de datos...');
        await connection.query('USE suscriptores_db');
        console.log('✅ Base de datos seleccionada');

        // 3. Crear tabla suscriptores
        console.log('📋 Creando tabla suscriptores...');
        await connection.query(`
            CREATE TABLE IF NOT EXISTS suscriptores (
                id INT AUTO_INCREMENT PRIMARY KEY,
                nombre VARCHAR(100) NOT NULL,
                email VARCHAR(150) NOT NULL UNIQUE,
                fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log('✅ Tabla suscriptores creada');

        // 4. Crear tabla intereses
        console.log('📋 Creando tabla intereses...');
        await connection.query(`
            CREATE TABLE IF NOT EXISTS intereses (
                id INT AUTO_INCREMENT PRIMARY KEY,
                descripcion VARCHAR(100) NOT NULL UNIQUE
            )
        `);
        console.log('✅ Tabla intereses creada');

        // 5. Crear tabla de relación
        console.log('📋 Creando tabla de relación...');
        await connection.query(`
            CREATE TABLE IF NOT EXISTS suscriptor_intereses (
                suscriptores_id INT NOT NULL,
                intereses_id INT NOT NULL,
                PRIMARY KEY (suscriptores_id, intereses_id),
                FOREIGN KEY (suscriptores_id) REFERENCES suscriptores(id) ON DELETE CASCADE,
                FOREIGN KEY (intereses_id) REFERENCES intereses(id) ON DELETE CASCADE
            )
        `);
        console.log('✅ Tabla de relación creada');

        // 6. Crear índices
        console.log('🔍 Creando índices...');
        try {
            await connection.query('CREATE INDEX idx_suscriptores_email ON suscriptores(email)');
            console.log('✅ Índice en email creado');
        } catch (error) {
            if (error.code === 'ER_DUP_KEYNAME') {
                console.log('⚠️  Índice en email ya existe');
            } else {
                throw error;
            }
        }
        
        try {
            await connection.query('CREATE INDEX idx_suscriptores_fecha ON suscriptores(fecha_registro)');
            console.log('✅ Índice en fecha creado');
        } catch (error) {
            if (error.code === 'ER_DUP_KEYNAME') {
                console.log('⚠️  Índice en fecha ya existe');
            } else {
                throw error;
            }
        }
        
        try {
            await connection.query('CREATE INDEX idx_intereses_descripcion ON intereses(descripcion)');
            console.log('✅ Índice en descripción creado');
        } catch (error) {
            if (error.code === 'ER_DUP_KEYNAME') {
                console.log('⚠️  Índice en descripción ya existe');
            } else {
                throw error;
            }
        }

        // Verificar que las tablas se crearon correctamente
        console.log('\n🔍 Verificando estructura de la base de datos...');
        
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
    setupDatabaseSimple();
}

module.exports = setupDatabaseSimple; 