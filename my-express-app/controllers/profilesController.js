const db = require('../database');

exports.getAllProfiles = (req, res) => {
    const limit = parseInt(req.query.limit) || 100;
    const page = parseInt(req.query.page) || 1;
    const offset = (page - 1) * limit;

    db.query('SELECT COUNT(*) AS count FROM Profile', (err, countResults) => {
        if (err) {
            console.error(err);
            res.status(500).send('Server error');
            return;
        }

        const totalProfiles = countResults[0].count;

        db.query('SELECT * FROM Profile LIMIT ?, ?', [offset, limit], (err, profiles) => {
            if (err) {
                console.error(err);
                res.status(500).send('Server error');
                return;
            }
            res.json({ totalProfiles, profiles });
        });
    });
};
