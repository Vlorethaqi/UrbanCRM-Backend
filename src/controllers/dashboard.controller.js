
'use strict';

const dashboardService = require('../services/dashboard.service');

const getDashboardStats = async (req, res) => {
    try {
        const companyId = req.user.company_id;

        const stats = await dashboardService.getDashboardStats(companyId);

        return res.status(200).json({
            success: true,
            message: 'Dashboard statistics retrieved successfully.',
            data: stats
        });

    } catch (error) {
        console.error('Dashboard statistics error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to retrieve dashboard statistics.'
        });
    }
};

module.exports = {
    getDashboardStats
};
