import { useReducer, useState } from "react";
import jobsData from "../data/jobs";
import JobCard from "../components/JobCard";
import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";

const initialState = { search: "", category: "All" };

function reducer(state, action) {
  switch (action.type) {
    case "SET_SEARCH":
      return { ...state, search: action.payload };
    case "SET_CATEGORY":
      return { ...state, category: action.payload };
    default:
      return state;
  }
}

export default function Jobs() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [jobs] = useState(jobsData);

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(state.search.toLowerCase());
    const matchesCategory = state.category === "All" || job.category === state.category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Job Listings</h1>
      <SearchBar onSearch={(val) => dispatch({ type: "SET_SEARCH", payload: val })} />
      <FilterPanel onFilter={(val) => dispatch({ type: "SET_CATEGORY", payload: val })} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {filteredJobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}
