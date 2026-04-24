import React, { useRef, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const Careers = () => {

  const fileInputref = useRef(null);
  const [formData, setFormData] = useState({ name: "", email: "", file: null });
  const [isLoading, setIsLoading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState("");

  const handleFileClick = () => {
    fileInputref.current.click();
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }

  const handleFileChnage = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const allowedTypes = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
      if (!allowedTypes.includes(file.type)) {
        setUploadMessage("Please upload a PDF or Word document");
        return;
      }
      // Validate file size (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        setUploadMessage("File size must be less than 2MB");
        return;
      }
      setFormData(prev => ({
        ...prev,
        file
      }));
      setUploadMessage("");
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name.trim()) {
      setUploadMessage("Please enter your name");
      return;
    }
    if (!formData.email.trim()) {
      setUploadMessage("Please enter your email");
      return;
    }
    if (!formData.file) {
      setUploadMessage("Please select a resume file");
      return;
    }

    setIsLoading(true);
    const form = new FormData();
    form.append("name", formData.name.trim());
    form.append("email", formData.email.trim());
    form.append("file", formData.file);

    try {
      const res = await fetch(`${API_URL}/api/apply`, {
        method: "POST",
        body: form
      });

      const data = await res.json();

      if (res.ok) {
        setUploadMessage("Resume uploaded successfully!");
        setFormData({ name: "", email: "", file: null });
        if (fileInputref.current) fileInputref.current.value = "";
        setTimeout(() => {
          setUploadMessage("");
          setShowModal(false);
        }, 3000);
      } else {
        setUploadMessage(data.message || "Error uploading resume");
      }
    } catch (error) {
      console.error("Error uploading resume:", error);
      setUploadMessage("Error uploading resume. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  const openModal = (jobTitle) => {
    setSelectedJob(jobTitle);
    setShowModal(true);
  }

  const closeModal = () => {
    setShowModal(false);
    setUploadMessage("");
    setFormData({ name: "", email: "", file: null });
    if (fileInputref.current) fileInputref.current.value = "";
  }

  return (
    <div id="careers" className="bg-[#0d0e0e] text-white min-h-screen px-6 py-12">

      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">Join Our Team</h1>
        <p className="text-gray-400">
          We are looking for passionate people who want to grow in digital marketing
          and Meta Ads. Work with us and build real-world experience.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-6 mt-12 max-w-5xl mx-auto">

        <div className="bg-[#1a1b1b] p-6 rounded-xl shadow-lg hover:scale-105 transition">
          <h2 className="text-xl font-semibold">Meta Ads Specialist</h2>
          <p className="text-gray-400 mt-2">
            Run and optimize Facebook & Instagram ads for clients.
          </p>
          <ul className="text-sm mt-3 text-gray-300">
            <li>• Experience: 0-2 Years</li>
            <li>• Type: Freelance / Remote</li>
          </ul>

          <button
            onClick={() => openModal("Meta Ads Specialist")}
            className="inline-block mt-4 bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Apply Now
          </button>
        </div>

        <div className="bg-[#1a1b1b] p-6 rounded-xl shadow-lg hover:scale-105 transition">
          <h2 className="text-xl font-semibold">Frontend Developer</h2>
          <p className="text-gray-400 mt-2">
            Build high-converting landing pages using React & Tailwind.
          </p>
          <ul className="text-sm mt-3 text-gray-300">
            <li>• Experience: Fresher / 1 Year</li>
            <li>• Type: Remote</li>
          </ul>

          <button
            onClick={() => openModal("Frontend Developer")}
            className="inline-block mt-4 bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Apply Now
          </button>
        </div>

      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-[#1a1b1b] p-8 rounded-xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">Apply for {selectedJob}</h2>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-white text-2xl"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Full Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 rounded-lg bg-[#0d0e0e] text-white border border-gray-600 focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>

              <div className="mb-4">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 rounded-lg bg-[#0d0e0e] text-white border border-gray-600 focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>

              <input
                type="file"
                ref={fileInputref}
                onChange={handleFileChnage}
                className="hidden"
                accept=".pdf,.doc,.docx"
              />

              <div className="mb-4">
                <button
                  type="button"
                  onClick={handleFileClick}
                  className="w-full bg-blue-600 px-6 py-2 rounded-lg hover:bg-blue-700 transition text-white font-medium mb-2">
                  {formData.file ? `Selected: ${formData.file.name}` : "Choose Resume File"}
                </button>
              </div>

              {uploadMessage && (
                <div className={`mb-4 p-3 rounded-lg ${uploadMessage.includes("successfully") ? "bg-green-600" : "bg-red-600"} text-white text-sm`}>
                  {uploadMessage}
                </div>
              )}

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 bg-gray-600 px-6 py-3 rounded-xl font-medium hover:bg-gray-700 transition text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 bg-green-500 px-6 py-3 rounded-xl font-medium hover:bg-green-600 transition text-white disabled:bg-gray-500 disabled:cursor-not-allowed">
                  {isLoading ? "Uploading..." : "Send Resume"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Careers;