import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import convertState from "../utils/convertState";
import AddData from "../components/AddData";

export default function Detail() {
  const { state } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  // FETCH DATA + LOAD DARI LOCALSTORAGE
  useEffect(() => {
    fetch("https://api.covidtracking.com/v1/states/current.json")
      .then(res => res.json())
      .then(result => {
        const findData = result.find(item => item.state === state);

        // cek apakah ada data tersimpan
        const savedData = localStorage.getItem(state);

        if (savedData) {
          setData(JSON.parse(savedData));
        } else {
          setData(findData);
        }
      });
  }, [state]);

  // TAMBAH DATA + SIMPAN KE LOCALSTORAGE
  const handleAddData = (newData) => {
    const updatedData = {
      ...data,
      positive: (data.positive || 0) + newData.positive,
      hospitalizedCurrently: (data.hospitalizedCurrently || 0) + newData.hospitalizedCurrently,
      recovered: (data.recovered || 0) + newData.recovered,
      death: (data.death || 0) + newData.death
    };

    setData(updatedData);

    // simpan ke localStorage
    localStorage.setItem(state, JSON.stringify(updatedData));
  };

  if (!data) {
    return <p className="text-center mt-10 text-xl">Loading...</p>;
  }

  return (
    <div className="container mt-4">

      {/* BUTTON KEMBALI */}
      <button
        onClick={() => navigate("/")}
        className="btn btn-secondary mb-4"
      >
        ⬅️ Kembali ke Home
      </button>

      {/* DATA UTAMA */}
      <div className="bg-white p-6 rounded-2xl shadow-lg mb-6">
        <h2 className="text-3xl font-bold text-green-600 mb-4">
          {convertState[data.state] || data.state}
        </h2>

        <div className="grid grid-cols-2 gap-4 text-lg">
          <p>🟡 Positif: {data.positive || 0}</p>
          <p>🏥 Dirawat: {data.hospitalizedCurrently || 0}</p>
          <p>💚 Sembuh: {data.recovered || 0}</p>
          <p>⚫ Meninggal: {data.death || 0}</p>
        </div>
      </div>

      {/* FORM TAMBAH DATA */}
      <AddData onAdd={handleAddData} />

    </div>
  );
}