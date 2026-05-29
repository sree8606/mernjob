function JobCard({ title, company, location, salary }) {
  return (
    <div className="job-card">
      {/* Company Badge */}
      <div className="badge">{company}</div>

      {/* Job Title */}
      <h2 className="job-title">{title}</h2>

      {/* Details */}
      <p className="job-text"> {location}</p>
      <p className="job-text"> {salary}</p>

      {/* Button */}
      <button className="btn">Apply Now</button>
    </div>
  );
}

export default JobCard;