export default function MyTrips() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Trips</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border p-4 rounded shadow">
          <h2 className="font-bold">Europe Trip</h2>
          <p>Paris → Rome → Berlin</p>
          <button className="mt-2 text-blue-600">View</button>
        </div>
      </div>
    </div>
  )
}
