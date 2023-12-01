const db = require('../database');

exports.getAllPrograms = (req, res) => {
    const limit = parseInt(req.query.limit) || 100; // default limit to 100
    const page = parseInt(req.query.page) || 1;
    const offset = (page - 1) * limit;

    db.query('SELECT COUNT(*) AS count FROM Program', (err, countResults) => {
        if (err) {
            console.error(err);
            res.status(500).send('Server error');
            return;
        }

        const totalPrograms = countResults[0].count;

        db.query('SELECT * FROM Program LIMIT ?, ?', [offset, limit], (err, programs) => {
            if (err) {
                console.error(err);
                res.status(500).send('Server error');
                return;
            }
            res.json({ totalPrograms, programs });
        });
    });
};