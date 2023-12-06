const db = require('../database');

exports.getAllBlogs = (req, res) => {
    const limit = parseInt(req.query.limit) || 100; // default limit to 100
    const page = parseInt(req.query.page) || 1;
    const offset = (page - 1) * limit;

    db.query('SELECT COUNT(*) AS count FROM Blog', (err, countResults) => {
        if (err) {
            console.error(err);
            res.status(500).send('Server error');
            return;
        }

        const totalBlogs = countResults[0].count;

        db.query('SELECT * FROM Blog ORDER BY BlogId DESC LIMIT ?, ?', [offset, limit], (err, blogs) => {
            if (err) {
                console.error(err);
                res.status(500).send('Server error');
                return;
            }
            res.json({ totalBlogs, blogs });
        });
    });
};

exports.getBlogById = (req, res) => {
    const blogId = req.params.id;

    db.query('SELECT * FROM Blog WHERE BlogId = ?', [blogId], (err, blogResults) => {
        if (err) {
            // handle error
            return;
        }

        db.query('SELECT * FROM Comment WHERE BlogId = ?', [blogId], (err, commentResults) => {
            if (err) {
                // handle error
                return;
            }

            db.query('SELECT Hashtag.* FROM Hashtag JOIN HashTypes ON Hashtag.HashtagId = HashTypes.HashtagId WHERE HashTypes.BlogId = ?', [blogId], (err, hashtagResults) => {
                if (err) {
                    // handle error
                    return;
                }

                res.json({ blog: blogResults[0], comments: commentResults, hashtags: hashtagResults });
            });
        });
    });
};

exports.updateBlog = (req, res) => {
    const blogId = req.params.id;
    const { BlogContent } = req.body;

    const query = 'UPDATE Blog SET BlogContent = ?, LastEdited = CURRENT_TIMESTAMP WHERE BlogId = ?';
    db.query(query, [BlogContent, blogId], (error, results) => {
        if (error) {
            res.status(500).json({ status: "failure", reason: error.message });
        } else {
            res.status(200).json({ status: "success", message: "Blog updated successfully" });
        }
    });
};

exports.createBlog = (req, res) => {
    const { title, interest, country, date, content } = req.body;

    db.query('SELECT MAX(BlogId) FROM Blog', (error, results) =>  {
        if (error) {
            res.status(500).json({ status: "failure", reason: error.message });
            return;
        } 

        const bId = Object.values(results[0])[0] + 1;

        const query = 'INSERT INTO Blog (BlogId, UserId, BlogTitle, BlogContent, InterestArea, Country, DateTime) VALUES (?, ?, ?, ?, ?, ?, ?)';
        
        db.query(query, [bId, 1, title, content, interest, country, date ], (error, results) => {
            if (error) {
                res.status(500).json({ status: "failure", reason: error.message });
            } else {
                res.status(201).json({ status: "success", data: req.body });
            }
        });
    });
};

exports.deleteBlog = (req, res) => {
    const blogId = req.params.id;

    const prequery = 'DELETE FROM Comment WHERE BlogId = ?';
    const prequery2 = 'DELETE FROM HashTypes WHERE BlogId = ?';

    db.query(prequery, [blogId], (error, results) => {
        if (error) {
            console.log(error)
        } else {
            console.log("success")
        }

        db.query(prequery2, [blogId], (error, results) => {
            if (error) {
                console.log(error)
            } else {
                console.log("success")
            }

            const query = 'DELETE FROM Blog WHERE BlogId = ?';
            db.query(query, [blogId], (error, results) => {
                if (error) {
                    res.status(500).json({ status: "failure", reason: error.message });
                } else {
                    res.status(200).json({ status: "success", message: "Program deleted successfully" });
                }
            });
        });
    });
};