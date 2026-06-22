import { useNavigate } from "react-router-dom"
import "./Navbar.css"

const Navbar = () => {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("token")
    navigate("/")
  }

  return (
    <nav className="navbar">

      <h2>AI Travel Planner</h2>

      <div>
        <button onClick={handleLogout}>
        Logout
      </button>
      </div>

    </nav>
  )
}

export default Navbar