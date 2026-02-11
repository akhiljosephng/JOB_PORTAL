import React, { useState } from "react";

function ApplyJobModal({ jobId, closeModal }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const [resume, setResume] = useState(null);

  // Handle text input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // ✅ THIS WAS MISSING
  const handleFileChange = (e) => {
    setResume(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("phone", formData.phone);
    data.append("resume", resume);
    data.append("job_id", jobId);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/apply/", {
        method: "POST",
        body: data
      });

      const result = await response.json();
      alert(result.message);
      closeModal();
    } catch (error) {
      console.log("Error:", error);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Apply for Job</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            required
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            required
            onChange={handleChange}
          />

          <input
            type="file"
            name="resume"
            required
            onChange={handleFileChange}
          />

          <button type="submit" className="submit-btn">
            Submit
          </button>

          <button
            type="button"
            className="cancel-btn"
            onClick={closeModal}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

export default ApplyJobModal;