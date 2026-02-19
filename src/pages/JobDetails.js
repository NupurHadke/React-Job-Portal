import { useParams } from "react-router-dom";
import jobs from "../data/jobsData";

function JobDetails() {
  const { id } = useParams();

  const job = jobs.find(j => j.id === parseInt(id));

  const saveJob = () => {
    let saved = JSON.parse(localStorage.getItem("savedJobs")) || [];

    const alreadySaved = saved.find(j => j.id === job.id);

    if (!alreadySaved) {
      saved.push(job);
      localStorage.setItem("savedJobs", JSON.stringify(saved));
      alert("Job Saved!");
    } else {
      alert("Job Already Saved!");
    }
  };

  return (
  <div className="container">
    <div className="job-card">
      <h2>{job.title}</h2>
      <p><strong>{job.company}</strong></p>
      <p>{job.location}</p>
      <p>{job.description}</p>

      <button className="save-btn" onClick={saveJob}>
        Save Job
      </button>
    </div>
  </div>
);
}

export default JobDetails;