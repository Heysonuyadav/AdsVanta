import ApplicationModel from "../model/ApplicationModel.js";

const uploadResume = async (req, res) => {
    try {
        const { name, email } = req.body;

        // Validation
        if (!name || !email || !req.file) {
            return res.status(400).json({ message: "Name, email, and resume file are required" });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: "Invalid email format" });
        }

        const newApp = new ApplicationModel({
            name: name.trim(),
            email: email.trim(),
            resume: req.file.filename
        });

        await newApp.save();
        res.status(201).json({
            message: "Application submitted successfully",
            id: newApp._id
        });
    } catch (error) {
        console.error("Upload error:", error);
        res.status(500).json({ message: "Error submitting application", error: error.message });
    }
};

const getApplication = async (req, res) => {
    try {
        const data = await ApplicationModel.find().sort({ createdAt: -1 });
        const result = data.map((item) => ({
            ...item.toObject(),
            resumeUrl: `/uploads/${item.resume}`,
        }));
        res.json(result);
    } catch (error) {
        console.error("Get applications error:", error);
        res.status(500).json({ message: "Error fetching applications" });
    }
};

export { uploadResume, getApplication };