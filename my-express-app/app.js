const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); // Parse JSON bodies

// Import routes
const profilesRoutes = require('./routes/profiles');
const programsRoutes = require('./routes/programs');
const blogsRoutes = require('./routes/blogs');
const commentsRoutes = require('./routes/comments');
const hashtagsRoutes = require('./routes/hashtag');
const searchRoutes = require('./routes/search');
const enrollmentsRoutes = require('./routes/enrollments');
const recommendationsRoutes = require('./routes/recommendations');
const userEngagementRoutes = require('./routes/userEngagement');

// Use routes
app.use('/api/profiles', profilesRoutes);
app.use('/api/programs', programsRoutes);
app.use('/api/blogs', blogsRoutes);
app.use('/api/comments', commentsRoutes);
app.use('/api/hashtag', hashtagsRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/enrollments', enrollmentsRoutes);
app.use('/api/recommendations', recommendationsRoutes);
app.use('/api/user-engagement', userEngagementRoutes);

// Basic route for testing
app.get('/', (req, res) => {
    res.send('Hello from Express.js backend!');
});


// Starting the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});