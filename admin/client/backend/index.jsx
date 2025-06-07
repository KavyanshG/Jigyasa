require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { google } = require('googleapis');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const oAuth2Client = new google.auth.OAuth2(
  process.env.CLIENT_ID,
  process.env.CLIENT_SECRET,
  process.env.REDIRECT_URI
);
oAuth2Client.setCredentials({ refresh_token: process.env.REFRESH_TOKEN });

const calendar = google.calendar({ version: 'v3', auth: oAuth2Client });

app.post('/schedule', async (req, res) => {
  const { school, grade, subject, date, startTime, endTime } = req.body;

  const event = {
    summary: `${subject} Class - Grade ${grade}`,
    description: `School: ${school}\nSubject: ${subject}`,
    start: {
      dateTime: new Date(`${date}T${startTime}:00`).toISOString(),
      timeZone: 'Asia/Kolkata',
    },
    end: {
      dateTime: new Date(`${date}T${endTime}:00`).toISOString(),
      timeZone: 'Asia/Kolkata',
    },
  };

  try {
    const response = await calendar.events.insert({
      calendarId: 'primary',
      requestBody: event,
    });
    res.status(200).json({ message: 'Event created', eventId: response.data.id });
  } catch (err) {
    console.error('Error creating calendar event:', err);
    res.status(500).json({ error: 'Failed to create event' });
  }
});

app.listen(5000, () => console.log('Server running on http://localhost:5000'));
