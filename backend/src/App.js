import express from "express";
import cors from "cors";
import path from "path";
import ApplicationRoute from "./routes/ApplicationRoute.js";
import LeadRoute from "./routes/LeadRoute.js";

const app = express();

// Middleware
app.use(cors({
    origin: "https://advanta-sand.vercel.app",
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// Routes
app.use("/api", ApplicationRoute);
app.use("/api", LeadRoute);

// Health check endpoint
app.get("/health", (req, res) => {
    res.json({ status: "Server is running" });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error("Server error:", err);
    res.status(err.status || 500).json({
        message: err.message || "Internal server error"
    });
});

export default app;
