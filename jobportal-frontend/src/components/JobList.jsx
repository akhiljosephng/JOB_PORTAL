import React, { useEffect, useState } from "react";
import axios from "axios";
import ApplyJobModal from "./ApplyJobModal";
import "./JobList.css";

function JobList() {
  const [jobs, setJobs] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState(null);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/jobs/")
      .then((res) => setJobs(res.data));
  }, []);

  const openApplyModal = (jobId) => {
    setSelectedJobId(jobId);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedJobId(null);
  };

  return (
    <div className="container">
      <h1 className="title">🚀 Job Portal</h1>

      <div className="job-grid">
        {jobs.map((job) => (
          <div key={job.id} className="job-card">
            <h2>{job.title}</h2>
            <p><strong>Company:</strong> {job.company}</p>
            <p><strong>Skills:</strong> {job.skills}</p>
            <p className="desc">{job.description}</p>

            <button 
              className="apply-btn"
              onClick={() => openApplyModal(job.id)}
            >
              Apply Now
            </button>
          </div>
        ))}
      </div>

      {showModal && (
        <ApplyJobModal
          jobId={selectedJobId}
          closeModal={closeModal}
        />
      )}
    </div>
  );
}

export default JobList;