import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../component/Navbar";
import "./Dashboard.css";
import { getTrips, deleteTrip } from "../api/tripApi";

const Dashboard = () => {
  const navigate = useNavigate();

  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      const data = await getTrips();
      console.log("Trips API Response:", data);
      setTrips(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this trip?"
    );

    if (!confirmDelete) return;

    try {
      await deleteTrip(id);

      // Remove deleted trip from UI
      setTrips((prevTrips) =>
        prevTrips.filter((trip) => trip._id !== id)
      );

      alert("Trip deleted successfully!");
    } catch (error) {
      console.error(error);
      alert(error.message || "Failed to delete trip");
    }
  };

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <div className="dashboard-header">
          <h1>My Trips</h1>

          <button onClick={() => navigate("/generate-trip")}>
            + Generate Trip
          </button>
        </div>

        {loading ? (
          <h3>Loading...</h3>
        ) : trips.length === 0 ? (
          <div className="trip-container">
            <h3>No trips found</h3>
            <p>Generate your first AI trip.</p>
          </div>
        ) : (
          <div className="trip-grid">
            {trips.map((trip) => (
              <div className="trip-card" key={trip._id}>
                <h3>{trip.destination}</h3>
                <p>{trip.days} Days</p>

                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    marginTop: "15px",
                  }}
                >
                  <button
                    onClick={() => navigate(`/trip/${trip._id}`)}
                  >
                    View
                  </button>

                  <button
                    onClick={() => handleDelete(trip._id)}
                    style={{
                      backgroundColor: "#dc3545",
                      color: "white",
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Dashboard;