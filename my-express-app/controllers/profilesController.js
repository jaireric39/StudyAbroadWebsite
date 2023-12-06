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

exports.createProfile = (req, res) => {
    const { last, first, role, dept, courses, contact, interest, email, pass } = req.body;

    db.query('SELECT MAX(UserId) FROM Profile', (error, results) =>  {
        if (error) {
            res.status(500).json({ status: "failure", reason: error.message });
            return;
        } 

        const uId = Object.values(results[0])[0] + 1;

        const query = 'INSERT INTO Profile (UserId, LastName, FirstName, Role, Department, Courses, Contact, InterestArea, Email, Password) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
        
        db.query(query, [uId, 1, last, first, role, dept, courses, contact, interest, email, pass ], (error, results) => {
            if (error) {
                res.status(500).json({ status: "failure", reason: error.message });
            } else {
                res.status(201).json({ status: "success", data: req.body });
            }
        });
    });
};
