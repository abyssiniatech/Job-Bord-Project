import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-teal-400 text-white p-4 flex justify-between">
      <h1 className="text-2xl font-bold">JobBoard</h1>
      <div className="space-x-4 bg-white-50 rounded ">
        <Link to="/" className="hover:underline  text-2xl text-white font-bold-md ">Home</Link>
        <Link to="/jobs" className="hover:underline text-2xl text-white font-bold-md">Jobs</Link>
      </div>
    </nav>
  );
}
