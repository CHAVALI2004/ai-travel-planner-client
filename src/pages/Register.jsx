import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import "./Register.css"

const Register = () => {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  })

  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleChange = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async e => {
    e.preventDefault()

    setError("")
    setLoading(true)

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message)
      }

      alert("Registration Successful")

      navigate("/")
    } catch (err) {
      setError(err.message)
    }

    setLoading(false)
  }

  return (
    <div className="register-container">
      <div className="register-box">

        <h1>AI Travel Planner</h1>
        <p>Create your account</p>

        {error && <p className="error">{error}</p>}

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Name</label>

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit">
            {loading ? "Creating Account..." : "Register"}
          </button>

        </form>

        <p className="login-text">
          Already have an account?
          <Link to="/"> Login</Link>
        </p>

      </div>
    </div>
  )
}

export default Register