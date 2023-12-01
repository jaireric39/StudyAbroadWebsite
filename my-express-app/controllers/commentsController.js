const db = require('../database');

exports.getCommentsForBlog = (req, res) => {
    const blogId = req.params.blogId;
    db.query('SELECT * FROM Comment WHERE BlogId = ?', [blogId], (err, results) => {
        if (err) {
            console.error(err);
            res.status(500).send('Server error');
            return;
        }
        res.json(results);
    });
};
