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

module.exports = {
    createVolunteerApplication
};