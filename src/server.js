'use strict';

require('dotenv').config();

const app = require('./app');
const db = require('../models');

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        await db.sequelize.authenticate();

        console.log('Database connection successful!');

        app.listen(PORT, () => {
            console.log(`Urban CRM server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Unable to connect to database:', error.message);
        process.exit(1);
    }
}

startServer();