require('dotenv').config();

const cors = require('cors');
const express = require('express');
const connectDB = require('./config/db');
const notificationRoutes = require('./routes/notifications.routes');
const volunteerRoutes = require('./routes/volunteers.routes');
const schoolRoutes = require('./routes/schools.routes');
const quizRoutes = require('./routes/quiz.routes');
const chapterRoutes = require('./routes/chapter.routes');

const port = process.env.PORT;

connectDB();
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/notifications', notificationRoutes);
app.use('/api/volunteers', volunteerRoutes);
app.use('/api/schools', schoolRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/chapters', chapterRoutes);

app.listen(port, () => {
    console.log(`Server Started at ${port}`);
});