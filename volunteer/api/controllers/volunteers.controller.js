const VolunteerApplication = require('../models/Volunteer');

const createVolunteerApplication = async (req, res) => {
    try {
        const newApplication = new VolunteerApplication(req.body);
        await newApplication.save();
        // return newApplication;
        res.status(200).json({"ok": "ok"})
    } catch (error) {
        throw new Error(`Error creating volunteer application: ${error.message}`);
    }
};

const getAllVolunteerApplications = async (req, res) => {
    try {
        const applications = await VolunteerApplication.find();
        res.status(200).json(applications);
    } catch (error) {
        res.status(500).json({ message: `Error fetching volunteer applications: ${error.message}` });
    }
};

module.exports = {
    createVolunteerApplication,
    getAllVolunteerApplications
};