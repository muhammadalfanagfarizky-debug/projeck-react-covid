import { useState } from "react";

export default function AddData({ onAdd }) {
  const [positif, setPositif] = useState("");
  const [dirawat, setDirawat] = useState("");
  const [sembuh, setSembuh] = useState("");
  const [meninggal, setMeninggal] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newData = {
      positive: Number(positif) || 0,
      hospitalizedCurrently: Number(dirawat) || 0,
      recovered: Number(sembuh) || 0,
      death: Number(meninggal) || 0
    };

    onAdd(newData);

    // reset form setelah submit
    setPositif("");
    setDirawat("");
    setSembuh("");
    setMeninggal("");
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="bg-white p-4 rounded-2xl shadow-lg mb-6"
    >
      <h2 className="text-lg font-bold mb-3">
        ➕ Tambah Data Kasus
      </h2>

      <div className="grid grid-cols-2 gap-3">

        <input
          type="number"
          placeholder="Tambah Positif"
          className="form-control"
          value={positif}
          onChange={(e) => setPositif(e.target.value)}
        />

        <input
          type="number"
          placeholder="Tambah Dirawat"
          className="form-control"
          value={dirawat}
          onChange={(e) => setDirawat(e.target.value)}
        />

        <input
          type="number"
          placeholder="Tambah Sembuh"
          className="form-control"
          value={sembuh}
          onChange={(e) => setSembuh(e.target.value)}
        />

        <input
          type="number"
          placeholder="Tambah Meninggal"
          className="form-control"
          value={meninggal}
          onChange={(e) => setMeninggal(e.target.value)}
        />

      </div>

      <button className="btn btn-success mt-3 w-full">
        Simpan Data
      </button>
    </form>
  );
}