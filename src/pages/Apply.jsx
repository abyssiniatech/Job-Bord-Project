import { useParams } from "react-router-dom";
import jobsData from "../data/jobs";
import JobForm from "../components/JobForm";

export default function Apply() {
  const { id } = useParams();
  const job = jobsData.find((j) => j.id === parseInt(id));

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Apply for {job.title}</h1>
      <JobForm />
    </div>
  );
}
