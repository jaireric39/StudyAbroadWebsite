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

exports.getProfileById = (req, res) => {
    const userId = req.params.id;

    db.query('SELECT * FROM Profile WHERE UserId = ?', [userId], (err, profileResults) => {
        if (err) {
            // handle error
            return;
        }
        res.json({ profile: profileResults[0]});
    });
};


exports.createProfile = (req, res) => {
    console.log("hitting endpoint");
    const { email, password, lastName, firstName, role, department, courses, contact, interestArea } = req.body;


    db.query('SELECT MAX(UserId) FROM Profile', (error, results) =>  {
        if (error) {
            res.status(500).json({ status: "failure", reason: error.message });
            return;
        } 

        const uId = Object.values(results[0])[0] + 1;

        const query = 'INSERT INTO Profile (UserId, Email, Password, LastName, FirstName, Role, Department, Courses, Contact, InterestArea) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
        
        db.query(query, [uId, email, password, lastName, firstName, role, department, courses, contact, interestArea ], (error, results) => {
            if (error) {
                res.status(500).json({ status: "failure", reason: error.message });
            } else {
                res.status(201).json({ status: "success", data: req.body });
            }
        });
    });
};

exports.updateProfile = (req, res) => {
    console.log("hitting endpoint");
    const userId = req.params.id;
    const {
        email,
        password,
        lastName,
        firstName,
        role,
        department,
        courses,
        contact,
        interestArea,
    } = req.body;

    const query =
        'UPDATE Profile SET Email=?, Password=?, LastName=?, FirstName=?, Role=?, Department=?, Courses=?, Contact=?, InterestArea=? WHERE UserId = ?';

        db.query(
            query,
            [email, password, lastName, firstName, role, department, courses, contact, interestArea, userId],
            (error, results) => {
                if (error) {
                    res.status(500).json({ status: 'failure', reason: error.message });
                } else {
                    res.status(200).json({ status: 'success', message: 'Profile updated successfully' });
                }
            }
        );
};

// exports.updateBlog = (req, res) => {
//     const blogId = req.params.id;
//     const { BlogContent } = req.body;

//     const query = 'UPDATE Blog SET BlogContent = ?, LastEdited = CURRENT_TIMESTAMP WHERE BlogId = ?';
//     db.query(query, [BlogContent, blogId], (error, results) => {
//         if (error) {
//             res.status(500).json({ status: "failure", reason: error.message });
//         } else {
//             res.status(200).json({ status: "success", message: "Blog updated successfully" });
//         }
//     });
// };
