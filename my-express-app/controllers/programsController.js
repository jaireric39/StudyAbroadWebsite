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

        db.query('SELECT * FROM Program ORDER BY ProgramId DESC LIMIT ?, ?', [offset, limit], (err, programs) => {
            if (err) {
                console.error(err);
                res.status(500).send('Server error');
                return;
            }
            res.json({ totalPrograms, programs });
        });
    });
};

exports.createProgram = (req, res) => {
    const { pname, country, sdate, edate, term, price, gpa, class: classStanding, housing, university, dept, deadline } = req.body;

    db.query('SELECT MAX(ProgramId) FROM Program', (error, results) =>  {
        if (error) {
            res.status(500).json({ status: "failure", reason: error.message });
            return;
        } 

        const pId = Object.values(results[0])[0] + 1;

        const query = 'INSERT INTO Program (ProgramId, ProgramName, Country, StartDate, EndDate, Term, EstimatedPrice, MinGPA, ClassStanding, HousingType, University, Department, Deadline) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
        
        db.query(query, [pId, pname, country, sdate, edate, term, price, gpa, classStanding, housing, university, dept, deadline], (error, results) => {
            if (error) {
                res.status(500).json({ status: "failure", reason: error.message });
            } else {
                res.status(201).json({ status: "success", data: req.body });
            }
        });
    });
};

exports.deleteProgram = (req, res) => {
    const programId = req.params.id;

    const prequery = 'DELETE FROM Enrollments WHERE ProgramId = ?';

    db.query(prequery, [programId], (error, results) => {
        if (error) {
            console.log(error)
        } else {
            console.log("success")
        }

        const query = 'DELETE FROM Program WHERE ProgramId = ?';
        db.query(query, [programId], (error, results) => {
            if (error) {
                res.status(500).json({ status: "failure", reason: error.message });
            } else {
                res.status(200).json({ status: "success", message: "Program deleted successfully" });
            }
        });

    });
};