const db = require('../database');

exports.getRecommendations = (req, res) => {
    const userId = parseInt(req.params.userId);

    // SQL query to fetch recommendations based on user's department
    const recommendationsQuery = `
        (SELECT P.ProgramId, P.ProgramName, P.Department, P.Country, P.StartDate, P.EndDate
        FROM Program P JOIN Profile F ON P.Department = F.Department
        WHERE F.UserId = ?)

        UNION

        (SELECT P.ProgramId, P.ProgramName, P.Department, P.Country, P.StartDate, P.EndDate
        FROM Profile F JOIN Blog B ON B.InterestArea = F.InterestArea JOIN Program P ON P.Country = B.Country
        WHERE F.UserId = ?)
    `;

    // Executing the recommendations query with userId passed twice
    db.query(recommendationsQuery, [userId, userId], (error, results) => {
        if (error) {
            return res.status(500).json({ status: "failure", reason: error.message });
        }

        res.json({
            status: "success",
            data: results
        });
    });
};
