
const express = require("express")
const cors = require("cors")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")

const app = express()   // ✅ app must be created FIRST
app.use(cors())
app.use(express.json())

const users = [] // temporary in-memory users
const SECRET = "globetrotter_secret"

// ✅ Root route (optional, just for testing)
app.get("/", (req, res) => {
  res.send("GlobeTrotter Backend is running 🚀")
})

// Signup
app.post("/auth/signup", async (req, res) => {
  const { name, email, password } = req.body

  const existingUser = users.find(u => u.email === email)
  if (existingUser) {
    return res.status(400).json({ message: "User already exists" })
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  users.push({
    id: users.length + 1,
    name,
    email,
    password: hashedPassword,
  })

  res.json({ message: "Signup successful" })
})

// Login
app.post("/auth/login", async (req, res) => {
  const { email, password } = req.body

  const user = users.find(u => u.email === email)
  if (!user) {
    return res.status(400).json({ message: "User not found" })
  }

  const isMatch = await bcrypt.compare(password, user.password)
  if (!isMatch) {
    return res.status(400).json({ message: "Invalid password" })
  }

  const token = jwt.sign({ id: user.id }, SECRET, { expiresIn: "1h" })

  res.json({ token, name: user.name })
})

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000")
})






