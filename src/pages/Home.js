import React, { useState } from "react";
import { Link } from "react-router-dom";
import jobs from "../data/jobsData";
//import { FaMapMarkerAlt } from "react-icons/fa";
import { FaMapMarkerAlt, FaBuilding } from "react-icons/fa";

function Home() {

  const [search, setSearch] = useState("");

  
  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      
      <div className="hero">
        <h1>Find Your Dream Job</h1>
        <p>Explore thousands of opportunities across India</p>

<div className="stats">
  <div>
    <h2>500+</h2>
    <p>Jobs Posted</p>
  </div>
  <div>
    <h2>200+</h2>
    <p>Companies</p>
  </div>
  <div>
    <h2>1000+</h2>
    <p>Candidates</p>
  </div>
</div>

        <input
          type="text"
          placeholder="Search job title..."
          className="search-bar"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      
      <div className="job-grid">
        {filteredJobs.map((job) => (
          <div className="job-card" key={job.id}>
            <h3>{job.title}</h3>
            <p><FaBuilding /> {job.company}</p>
            <p><FaMapMarkerAlt /> {job.location}</p>

            <Link to={`/job/${job.id}`} className="view-btn">
              View Details
            </Link>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Home;