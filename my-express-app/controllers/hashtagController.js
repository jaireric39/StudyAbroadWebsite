const db = require('../database');

exports.getAllHashtags = (req, res) => {
    db.query('SELECT * FROM Hashtag', (err, results) => {
        if (err) {
            console.error(err);
            res.status(500).send('Server error');
            return;
        }
        res.json(results);
    });
};