import { useNavigate } from "react-router-dom"

export default function CreateTrip() {
  const navigate = useNavigate()

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Create New Trip</h1>

      <input className="w-full border p-2 mb-3" placeholder="Trip Name" />
      <input className="w-full border p-2 mb-3" type="date" />
      <input className="w-full border p-2 mb-3" type="date" />

      <textarea
        className="w-full border p-2 mb-3"
        placeholder="Trip Description"
      />

      <button
        onClick={() => navigate("/my-trips")}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Save Trip
      </button>
    </div>
  )
}
