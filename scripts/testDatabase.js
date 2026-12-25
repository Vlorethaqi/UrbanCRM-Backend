require('dotenv').config();

const db = require('../models');

async function testDatabase() {
    try {
        await db.sequelize.authenticate();

        console.log('Database connection successful!');

        console.log('Loaded models:');

        Object.keys(db).forEach(model => {
            if (db[model].sequelize) {
                console.log(`- ${model}`);
            }
        });

    } catch (error) {
        console.error('Database connection failed:', error);
    } finally {
        await db.sequelize.close();
    }
}

testDatabase();