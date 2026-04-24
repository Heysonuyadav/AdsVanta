import express from "express";
import upload from "../middleware/upload.js";
import { uploadResume, getApplication } from "../controller/uploadController.js";

const router = express.Router();

// Error handling middleware for multer
const uploadMiddleware = (req, res, next) => {
    upload.single("file")(req, res, (err) => {
        if (err) {
            return res.status(400).json({ message: err.message });
        }
        next();
    });
};

router.post("/apply", uploadMiddleware, uploadResume);
router.get("/application", getApplication);

export default router;