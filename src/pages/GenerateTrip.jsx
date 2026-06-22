import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../component/Navbar";
import { generateTrip } from "../api/tripApi";
import "./Generate.css";

const GenerateTrip = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    destination: "",
    days: "",
    budget: "",
    travelers: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const data = await generateTrip(formData);

      alert("Trip generated successfully!");

      // Go back to dashboard
      navigate("/dashboard");

      // OR open the generated trip directly
      // navigate(`/trip/${data.trip._id}`);
    } catch (error) {
      console.error(error);
      alert(error.message || "Failed to create trip");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="generate-trip">
        <div className="generate-trip-card">
          <h1>Generate New Trip</h1>
          <p>Fill in your travel details below.</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Destination</label>
              <input
                type="text"
                name="destination"
                placeholder="Enter destination"
                value={formData.destination}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Number of Days</label>
              <input
                type="number"
                name="days"
                placeholder="e.g. 5"
                value={formData.days}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Budget</label>
              <input
                type="text"
                name="budget"
                placeholder="e.g. ₹50,000"
                value={formData.budget}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Travelers</label>
              <input
                type="text"
                name="travelers"
                placeholder="e.g. 2 Adults"
                value={formData.travelers}
                onChange={handleChange}
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Creating..." : "Generate Trip"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default GenerateTrip;