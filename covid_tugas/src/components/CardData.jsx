import { Link } from "react-router-dom";
import convertState from "../utils/convertState";

export default function CardData({ data }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 hover:scale-105 transition">
      
      <h2 className="text-xl font-bold text-green-600">
        {convertState[data.state] || data.state}
      </h2>

      <div className="mt-2 text-sm space-y-1">
        <p>🟡 Positif: {data.positive || 0}</p>
        <p>🏥 Dirawat: {data.hospitalizedCurrently || 0}</p>
        <p>💚 Sembuh: {data.recovered || 0}</p>
        <p>⚫ Meninggal: {data.death || 0}</p>
      </div>

      <Link 
        to={`/detail/${data.state}`} 
        className="btn btn-success mt-3 w-full"
      >
        Detail
      </Link>
    </div>
  );
}