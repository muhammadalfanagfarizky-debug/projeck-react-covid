import { useEffect, useState } from "react";
import CardData from "../components/CardData";
import Stats from "../components/Stats";
import convertState from "../utils/convertState";

export default function Home() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState("desc");

  // FETCH API
  useEffect(() => {
  fetch("https://api.covidtracking.com/v1/states/current.json")
    .then(res => res.json())
    .then(result => {

      // cek localStorage untuk setiap state
      const updatedData = result.map(item => {
        const saved = localStorage.getItem(item.state);
        return saved ? JSON.parse(saved) : item;
      });

      setData(updatedData);
      setLoading(false);
    });
}, []);

  // FILTER (mapping Indonesia + search)
  let filterData = data.filter(item =>
    convertState[item.state] &&
    convertState[item.state].toLowerCase().includes(search.toLowerCase())
  );

  // HAPUS DUPLIKAT
  const uniqueData = [];
  const seen = new Set();

  filterData.forEach(item => {
    const nama = convertState[item.state];
    if (!seen.has(nama)) {
      seen.add(nama);
      uniqueData.push(item);
    }
  });

  // SORT
  uniqueData.sort((a, b) => {
    if (sort === "asc") return (a.positive || 0) - (b.positive || 0);
    return (b.positive || 0) - (a.positive || 0);
  });

  // LOADING
  if (loading) {
    return (
      <p className="text-center mt-10 text-xl">
        Loading data...
      </p>
    );
  }

  return (
    <div className="container mt-4">

      {/* STATS */}
      <Stats data={uniqueData} />

      {/* SEARCH & SORT */}
      <div className="flex flex-col md:flex-row gap-3 mb-4">
        <input
          type="text"
          placeholder="Cari provinsi..."
          className="form-control"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select 
          className="form-select"
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="desc">Positif Tertinggi</option>
          <option value="asc">Positif Terendah</option>
        </select>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {uniqueData.map((item, index) => (
          <CardData key={index} data={item} />
        ))}
      </div>

    </div>
  );
}