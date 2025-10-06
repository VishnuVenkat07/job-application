import Application from '../Models/applicationModel.js';
import sendEmail from '../utils/sendEmail.js';

export const submitApplication = async (req, res) => {
    try {
        if (!req.files || !req.files.photo || !req.files.resume) {
            return res.status(400).json({ message: 'Both a photo and a resume are required.' });
        }

        const { photo, resume } = req.files;

        const newApplication = new Application({
            ...req.body,
            photoPath: photo[0].path,
            resumePath: resume[0].path,
        });

        const savedApplication = await newApplication.save();
        
        await sendEmail(savedApplication);

        res.status(201).json({
            message: 'Application submitted successfully!',
            application: savedApplication
        });

    } catch (error) {
        console.error('Error submitting application:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};