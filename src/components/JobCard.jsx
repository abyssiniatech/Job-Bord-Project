import { Link } from "react-router-dom";

export default function JobCard({ job }) {
  return (
    <div className="card shadow-md p-4 m-2 border">
      <h2 className="card-title text-xl font-bold">{job.title}</h2>
      <p>{job.company}</p>
      <p className="text-gray-500">{job.location}</p>
      <Link to={`/apply/${job.id}`} className="btn btn-primary mt-3">
        Apply Now
      </Link>
    </div>
  );
}
