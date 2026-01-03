import { useNavigate } from "react-router-dom"

export default function Dashboard() {
  const navigate = useNavigate()

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">
        Welcome to GlobeTrotter 🌍
      </h1>

      <button
        onClick={() => navigate("/create-trip")}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Plan New Trip
      </button>

      <h2 className="mt-6 text-xl font-semibold">Your Trips</h2>
      <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border p-4 rounded shadow">
          <h3 className="font-bold">Europe Trip</h3>
          <p>10 Days | 3 Cities</p>
        </div>
      </div>
    </div>
  )
}
