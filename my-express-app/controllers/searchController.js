const db = require('../database');

exports.searchAll = (req, res) => {
    const searchTerm = `%${req.query.term}%`;

    // Search Profiles
    const searchProfiles = new Promise((resolve, reject) => {
        db.query('SELECT UserId, FirstName, LastName FROM Profile WHERE FirstName LIKE ? OR LastName LIKE ?', [searchTerm, searchTerm], (err, results) => {
            if (err) reject(err);
            else resolve(results);
        });
    });

    // Search Blogs
    const searchBlogs = new Promise((resolve, reject) => {
        db.query('SELECT BlogId, BlogTitle FROM Blog WHERE BlogTitle LIKE ?', [searchTerm], (err, results) => {
            if (err) reject(err);
            else resolve(results);
        });
    });

    // Search Programs
    const searchPrograms = new Promise((resolve, reject) => {
        db.query('SELECT ProgramId, ProgramName FROM Program WHERE ProgramName LIKE ?', [searchTerm], (err, results) => {
            if (err) reject(err);
            else resolve(results);
        });
    });

    // Combine results
    Promise.all([searchProfiles, searchBlogs, searchPrograms])
        .then(([profiles, blogs, programs]) => {
            res.json({ profiles, blogs, programs });
        })
        .catch(err => {
            console.error(err);
            res.status(500).send('Server error');
        });
};