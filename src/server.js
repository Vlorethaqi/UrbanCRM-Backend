
'use strict';

require('dotenv').config();

const cron = require('node-cron');

const app = require('./app');
const db = require('../models');

const grantService = require('./services/grant.service');

const PORT = process.env.PORT || 5000;


// Check approaching grant deadlines for all companies.
const scheduleGrantDeadlineNotifications = () => {
    cron.schedule('0 8 * * *', async () => {
        console.log('Starting daily grant deadline check...');

        try {
            const companies = await db.Company.findAll({
                attributes: ['id']
            });

            for (const company of companies) {
                const createdCount =
                    await grantService.createGrantDeadlineNotifications(
                        company.id,
                        7
                    );

                console.log(
                    `Company ${company.id}: ${createdCount} grant notifications created.`
                );
            }

            console.log('Grant deadline check completed.');
        } catch (error) {
            console.error(
                'Grant deadline notification error:',
                error.message
            );
        }
    }, {
        timezone: 'Europe/Belgrade'
    });

    console.log('Grant deadline notification scheduler initialized.');
};


async function startServer() {
    try {
        await db.sequelize.authenticate();

        console.log('Database connection successful!');

        scheduleGrantDeadlineNotifications();

        app.listen(PORT, () => {
            console.log(
                `Urban CRM server is running on port ${PORT}`
            );
        });

    } catch (error) {
        console.error(
            'Unable to connect to database:',
            error.message
        );

        process.exit(1);
    }
}

startServer();
