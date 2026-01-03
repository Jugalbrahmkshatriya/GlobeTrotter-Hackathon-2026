import { Link, useNavigate } from "react-router-dom"

export default function Signup() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">
      <div className="bg-white p-8 rounded shadow w-96">
        <h1 className="text-2xl font-bold mb-4 text-center">
          Create Account
        </h1>

        <input className="w-full border p-2 mb-3" placeholder="Name" />
        <input className="w-full border p-2 mb-3" placeholder="Email" />
        <input
          className="w-full border p-2 mb-3"
          type="password"
          placeholder="Password"
        />

        <button
          onClick={() => navigate("/")}
          className="w-full bg-green-600 text-white py-2 rounded"
        >
          Signup
        </button>

        <p className="mt-4 text-center">
          Already have an account?{" "}
          <Link to="/" className="text-green-600">
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}
