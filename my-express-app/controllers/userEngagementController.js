const db = require('../database');

exports.getUserEngagement = (req, res) => {
    db.query('CALL CategorizeUserEngagement()', [], (error, results) => {
        if (error) {
            return res.status(500).json({ status: "failure", reason: error.message });
        }

        res.json({
            status: "success",
            data: {
                departments: results[0],
                userEngagement: results[1]
            }
        });
    });
};