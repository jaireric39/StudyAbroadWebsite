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

exports.updateComment = (req, res) => {
    const commentId = req.params.id;
    const { CommentContent } = req.body;

    const query = 'UPDATE Comment SET CommentContent = ?, LastEdited = CURRENT_TIMESTAMP WHERE CommentId = ?';
    db.query(query, [CommentContent, commentId], (error, results) => {
        if (error) {
            res.status(500).json({ status: "failure", reason: error.message });
            return;
        }

        // Retrieve the updated comment
        db.query('SELECT * FROM Comment WHERE CommentId = ?', [commentId], (err, updatedResults) => {
            if (err) {
                res.status(500).json({ status: "failure", reason: err.message });
            } else {
                res.status(200).json({ status: "success", comment: updatedResults[0] });
            }
        });
    });
};

exports.createComment = (req, res) => {
    const { UserId, BlogId, CommentContent } = req.body;

    // Using the same timestamp for DateTime and LastEdited upon creation
    const currentTimestamp = new Date();

    const query = 'INSERT INTO Comment (UserId, BlogId, CommentContent, DateTime, LastEdited) VALUES (?, ?, ?, ?, ?)';
    db.query(query, [UserId, BlogId, CommentContent, currentTimestamp, currentTimestamp], (error, results) => {
        if (error) {
            res.status(500).json({ status: "failure", reason: error.message });
            return;
        }

        // Retrieve the newly created comment
        db.query('SELECT * FROM Comment WHERE CommentId = ?', [results.insertId], (err, newResults) => {
            if (err) {
                res.status(500).json({ status: "failure", reason: err.message });
            } else {
                res.status(201).json({ status: "success", comment: newResults[0] });
            }
        });
    });
};

exports.deleteComment = (req, res) => {
    const commentId = req.params.id;

    const query = 'DELETE FROM Comment WHERE CommentId = ?';
    db.query(query, [commentId], (error, results) => {
        if (error) {
            res.status(500).json({ status: "failure", reason: error.message });
        } else {
            res.status(200).json({ status: "success", message: "Comment deleted successfully" });
        }
    });
};