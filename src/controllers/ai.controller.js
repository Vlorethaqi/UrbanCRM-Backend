
'use strict';

const { Business } = require('../../models');
const aiService = require('../services/ai.service');

const generateBusinessSummary = async (req, res) => {
    try {
        const { businessId } = req.params;
        const companyId = req.user.company_id;

        const business = await Business.findOne({
            where: {
                id: businessId,
                company_id: companyId
            }
        });

        if (!business) {
            return res.status(404).json({
                success: false,
                message: 'Business not found.'
            });
        }

        const summary = await aiService.generateBusinessSummary(business);

        return res.status(200).json({
            success: true,
            message: 'AI business summary generated successfully.',
            data: {
                business_id: business.id,
                business_name: business.name,
                summary
            }
        });

    } catch (error) {
        console.error('AI business summary error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to generate AI business summary.'
        });
    }
};

module.exports = {
    generateBusinessSummary
};
