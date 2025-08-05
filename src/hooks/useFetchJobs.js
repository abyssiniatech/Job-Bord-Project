import { useEffect, useState } from "react";

export default function useFetchJobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    // Simulate API call
    setJobs([]);
  }, []);

  return jobs;
}
