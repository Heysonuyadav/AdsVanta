import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
        minlength: [2, "Name must be at least 2 characters"]
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Please provide a valid email"]
    },
    resume: {
        type: String,
        required: [true, "Resume file path is required"]
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
})

export default mongoose.model("Application", applicationSchema);