const db = require('../database');

exports.getAllEnrollments = (req, res) => {
    db.query('SELECT * FROM Enrollments', (err, results) => {
        if (err) {
            console.error(err);
            res.status(500).send('Server error');
            return;
        }
        res.json(results);
    });
};