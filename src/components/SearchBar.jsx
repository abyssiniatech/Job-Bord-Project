import { useEffect, useRef } from "react";

export default function SearchBar({ onSearch }) {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <input
      ref={inputRef}
      type="text"
      placeholder="Search jobs..."
      className="border p-2 rounded w-full mb-4"
      onChange={(e) => onSearch(e.target.value)}
    />
  );
}
