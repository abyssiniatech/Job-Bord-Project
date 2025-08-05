export default function FilterPanel({ onFilter }) {
  const categories = ["All", "Frontend", "Backend", "Full Stack", "Design"];

  return (
    <select
      className="border p-2 rounded"
      onChange={(e) => onFilter(e.target.value)}
    >
      {categories.map((cat) => (
        <option key={cat} value={cat}>{cat}</option>
      ))}
    </select>
  );
}
