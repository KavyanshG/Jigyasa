const VolunteerApplication = require('../models/Volunteer');

const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }

    try {
        const volunteer = await VolunteerApplication.findOne({ email });

        if (!volunteer) {
            return res.status(404).json({ message: 'Volunteer not found' });
        }

        // Assuming password is stored in plain text for simplicity; in production, use hashing
        if (volunteer.password !== password) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        res.status(200).json({
            message: 'Login successful',
            volunteerID: volunteer.volunteerID,
            name: volunteer.name,
            email: volunteer.email
        });
    } catch (error) {
        console.error('Error during login:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

module.exports = {
    login
};