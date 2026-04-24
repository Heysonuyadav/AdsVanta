import mongoose from "mongoose";

const leadSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
        minlength: [2, "Name must be at least 2 characters"],
    },
    business: {
        type: String,
        required: [true, "Business name is required"],
        trim: true,
    },
    budget: {
        type: String,
        default: "",
        trim: true,
    },
    whatsapp: {
        type: String,
        required: [true, "WhatsApp number is required"],
        trim: true,
    },
    goal: {
        type: String,
        enum: ["Sales", "Leads", ""],
        default: "Leads",
    },
    message: {
        type: String,
        default: "",
        trim: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.model("Lead", leadSchema);