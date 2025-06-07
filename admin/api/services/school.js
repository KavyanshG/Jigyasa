const School = require('../models/school');
const Syllabus = require('../models/syllabus');

// Get school by email function
const getSchoolByEmail = async (email) => {
    try {
        const school = await School.findOne({ 'contact.email': email });
        if (!school) {
            throw new Error('School not found');
        }
        return school;
    } catch (error) {
        throw new Error(`Error fetching school: ${error.message}`);
    }
};

// Create school function
const createSchool = async (schoolData) => {
    try {
        // Check if school with email already exists
        const existingSchool = await School.findOne({ 'contact.email': schoolData.contact.email });
        if (existingSchool) {
            throw new Error('School with this email already exists');
        }

        const school = new School(schoolData);
        const savedSchool = await school.save();
        return savedSchool;
    } catch (error) {
        if (error.name === 'ValidationError') {
            throw new Error(`Validation Error: ${error.message}`);
        }
        throw new Error(`Error creating school: ${error.message}`);
    }
};

// Get all schools function
const getAllSchools = async (filters = {}) => {
    try {
        const schools = await School.find(filters);
        return schools;
    } catch (error) {
        throw new Error(`Error fetching schools: ${error.message}`);
    }
};

// Get school by ID function
const getSchoolById = async (id) => {
    try {
        const school = await School.findById(id);
        if (!school) {
            throw new Error('School not found');
        }
        return school;
    } catch (error) {
        if (error.name === 'CastError') {
            throw new Error('Invalid school ID format');
        }
        throw new Error(`Error fetching school: ${error.message}`);
    }
};

// Update school function
const updateSchool = async (email, updateData) => {
    try {
        // Prevent email update if it's being changed
        if (updateData.contact && updateData.contact.email && updateData.contact.email !== email) {
            const existingSchool = await School.findOne({ 'contact.email': updateData.contact.email });
            if (existingSchool) {
                throw new Error('School with this email already exists');
            }
        }

        const school = await School.findOneAndUpdate(
            { 'contact.email': email },
            updateData,
            { 
                new: true,
                runValidators: true
            }
        );
        
        if (!school) {
            throw new Error('School not found');
        }
        
        return school;
    } catch (error) {
        if (error.name === 'ValidationError') {
            throw new Error(`Validation Error: ${error.message}`);
        }
        throw new Error(`Error updating school: ${error.message}`);
    }
};

// Delete school function
const deleteSchool = async (email) => {
    try {
        const school = await School.findOneAndDelete({ 'contact.email': email });
        if (!school) {
            throw new Error('School not found');
        }
        return school;
    } catch (error) {
        throw new Error(`Error deleting school: ${error.message}`);
    }
};

// Add completed items function
const addCompletedItems = async (email, completedItemData) => {
    try {
        const school = await School.findOneAndUpdate(
            { 'contact.email': email },
            { $push: { completedItems: completedItemData } },
            { 
                new: true,
                runValidators: true
            }
        );
        
        if (!school) {
            throw new Error('School not found');
        }
        
        return school;
    } catch (error) {
        if (error.name === 'ValidationError') {
            throw new Error(`Validation Error: ${error.message}`);
        }
        throw new Error(`Error adding completed items: ${error.message}`);
    }
};

// Remove completed items function
const removeCompletedItems = async (email, completedItemId) => {
    try {
        const school = await School.findOneAndUpdate(
            { 'contact.email': email },
            { $pull: { completedItems: { _id: completedItemId } } },
            { 
                new: true,
                runValidators: true
            }
        );
        
        if (!school) {
            throw new Error('School not found');
        }
        
        return school;
    } catch (error) {
        throw new Error(`Error removing completed items: ${error.message}`);
    }
};

// Get schools by status function
const getSchoolsByStatus = async (status) => {
    try {
        const schools = await School.find({ status });
        return schools;
    } catch (error) {
        throw new Error(`Error fetching schools by status: ${error.message}`);
    }
};

// Get schools by class and subject function
const getSchoolsByClassAndSubject = async (classNum, subject) => {
    try {
        const schools = await School.find({
            'completedItems': {
                $elemMatch: {
                    class: classNum,
                    subject: subject
                }
            }
        });
        return schools;
    } catch (error) {
        throw new Error(`Error fetching schools by class and subject: ${error.message}`);
    }
};

// Validate school data function
const validateSchoolData = (schoolData) => {
    const errors = {};

    if (!schoolData.name || schoolData.name.trim().length === 0) {
        errors.name = 'School name is required';
    }

    if (!schoolData.address || schoolData.address.trim().length === 0) {
        errors.address = 'Address is required';
    }

    if (!schoolData.contact) {
        errors.contact = 'Contact information is required';
    } else {
        if (!schoolData.contact.email) {
            errors['contact.email'] = 'Email is required';
        } else if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(schoolData.contact.email)) {
            errors['contact.email'] = 'Please enter a valid email';
        }

        if (!schoolData.contact.phone) {
            errors['contact.phone'] = 'Phone number is required';
        } else if (!/^\d{10}$/.test(schoolData.contact.phone)) {
            errors['contact.phone'] = 'Phone number must be 10 digits';
        }
    }

    if (schoolData.completedItems) {
        if (!Array.isArray(schoolData.completedItems)) {
            errors.completedItems = 'Completed items must be an array';
        } else {
            schoolData.completedItems.forEach((item, index) => {
                if (![6, 7, 8].includes(item.class)) {
                    errors[`completedItems.${index}.class`] = 'Class must be 6, 7, or 8';
                }
                if (!['physics', 'chemistry', 'biology'].includes(item.subject)) {
                    errors[`completedItems.${index}.subject`] = 'Subject must be physics, chemistry, or biology';
                }
                if (!Array.isArray(item.items)) {
                    errors[`completedItems.${index}.items`] = 'Items must be an array';
                }
            });
        }
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};

// Get complete items (syllabus + completed) for a school, class and subject
const getCompleteItemsForSchool = async (email, classNum, subject) => {
    try {
        // Get school with completed items
        const school = await School.findOne({ 'contact.email': email })
            .populate({
                path: 'completedItems.items',
                match: { class: classNum, subject: subject },
                populate: {
                    path: 'name resource'
                }
            });

        if (!school) {
            throw new Error('School not found');
        }

        // Get syllabus items
        const syllabus = await Syllabus.findOne({ class: classNum, subject })
            .populate({
                path: 'items',
                populate: {
                    path: 'name resource'
                }
            });

        if (!syllabus) {
            throw new Error('Syllabus not found for this class and subject');
        }

        // Get completed items for this class and subject
        const completedItems = school.completedItems
            .filter(item => item.class === classNum && item.subject === subject)
            .flatMap(item => item.items);

        // Combine syllabus and completed items
        const result = {
            schoolInfo: {
                name: school.name,
                email: school.contact.email,
                address: school.address
            },
            classInfo: {
                class: classNum,
                subject: subject
            },
            syllabusItems: syllabus.items,
            completedItems: completedItems,
            progress: {
                totalItems: syllabus.items.length,
                completedItems: completedItems.length,
                completionPercentage: (completedItems.length / syllabus.items.length) * 100
            }
        };

        return result;
    } catch (error) {
        throw new Error(`Error fetching complete items: ${error.message}`);
    }
};

// Export all functions as SchoolService object
const SchoolService = {
    getSchoolByEmail,
    createSchool,
    getAllSchools,
    getSchoolById,
    updateSchool,
    deleteSchool,
    addCompletedItems,
    removeCompletedItems,
    getSchoolsByStatus,
    getSchoolsByClassAndSubject,
    validateSchoolData,
    getCompleteItemsForSchool
};

module.exports = SchoolService;
