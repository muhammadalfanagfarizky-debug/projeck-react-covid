export default function Stats({ data }) {
  const totalPositive = data.reduce((acc, item) => acc + (item.positive || 0), 0);
  const totalDeath = data.reduce((acc, item) => acc + (item.death || 0), 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      <div className="bg-blue-500 text-black p-4 rounded-2xl shadow">
        <h2 className="text-lg">Total Positif</h2>
        <p className="text-2xl font-bold">{totalPositive}</p>
      </div>

      <div className="bg-red-500 text-black p-4 rounded-2xl shadow">
        <h2 className="text-lg">Total Meninggal</h2>
        <p className="text-2xl font-bold">{totalDeath}</p>
      </div>
    </div>
  );
}