import LeadModel from "../model/LeadModel.js";

const createLead = async (req, res) => {
    try {
        const { name, business, budget, whatsapp, goal, message } = req.body;

        if (!name || !business || !whatsapp) {
            return res.status(400).json({ message: "Name, business, and WhatsApp number are required" });
        }

        const cleanWhatsapp = whatsapp.toString().replace(/[^0-9]/g, "");
        if (!cleanWhatsapp) {
            return res.status(400).json({ message: "WhatsApp number must contain digits" });
        }

        const newLead = new LeadModel({
            name: name.trim(),
            business: business.trim(),
            budget: budget?.toString().trim() || "",
            whatsapp: cleanWhatsapp,
            goal: goal || "Leads",
            message: message?.trim() || "",
        });

        await newLead.save();
        res.status(201).json({ message: "Lead captured successfully", lead: newLead });
    } catch (error) {
        console.error("Create lead error:", error);
        res.status(500).json({ message: "Error creating lead", error: error.message });
    }
};

const getLeads = async (req, res) => {
    try {
        const data = await LeadModel.find().sort({ createdAt: -1 });
        res.json(data);
    } catch (error) {
        console.error("Get leads error:", error);
        res.status(500).json({ message: "Error fetching leads" });
    }
};

const deleteLead = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({ message: "Lead ID is required" });
        }

        const deletedLead = await LeadModel.findByIdAndDelete(id);

        if (!deletedLead) {
            return res.status(404).json({ message: "Lead not found" });
        }

        res.json({ message: "Lead deleted successfully", deletedLead });
    } catch (error) {
        console.error("Delete lead error:", error);
        res.status(500).json({ message: "Error deleting lead", error: error.message });
    }
};

export { createLead, getLeads, deleteLead };