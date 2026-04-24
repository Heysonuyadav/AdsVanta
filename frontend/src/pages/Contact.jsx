import React, { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    business: "",
    budget: "",
    goal: "Leads",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch(`${API_URL}/api/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          whatsapp: formData.phone,
          business: formData.business,
          budget: formData.budget,
          goal: formData.goal,
          message: formData.message,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to submit lead");
      }

      setStatus({ type: "success", message: "Thank you! Your inquiry has been received. We'll contact you shortly." });
      setFormData({ name: "", phone: "", business: "", budget: "", goal: "Leads", message: "" });
    } catch (error) {
      console.error(error);
      setStatus({ type: "error", message: error.message || "Submission failed" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="Contact" className="py-16 px-4 bg-[#0d0e0e] text-white text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-8">Contact Us</h2>

      <div className="mx-auto max-w-xl rounded-3xl border border-slate-800 bg-slate-950/90 p-8 shadow-xl shadow-slate-950/20">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
            className="p-3 rounded bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="WhatsApp Number"
            className="p-3 rounded bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            name="business"
            type="text"
            value={formData.business}
            onChange={handleChange}
            placeholder="Business Name"
            className="p-3 rounded bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            name="budget"
            type="text"
            value={formData.budget}
            onChange={handleChange}
            placeholder="Budget (optional)"
            className="p-3 rounded bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            name="goal"
            value={formData.goal}
            onChange={handleChange}
            className="p-3 rounded bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Leads">Leads</option>
            <option value="Sales">Sales</option>
          </select>

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Message"
            rows="4"
            className="p-3 rounded bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          {status.message && (
            <div className={`rounded-xl px-4 py-3 text-sm ${status.type === "success" ? "bg-emerald-500/15 text-emerald-200" : "bg-red-500/15 text-red-200"}`}>
              {status.message}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 transition p-3 rounded font-medium shadow-md"
          >
            {isSubmitting ? "Submitting..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;