import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './MyTrips.css'

const MyTrips = () => {
  const [trips, setTrips] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    getTrips()
  }, [])

  const getTrips = async () => {
    try {
      const token = localStorage.getItem('token')

      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/trips`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      const data = await res.json()

      if (res.ok) {
        setTrips(data)
      } else {
        alert(data.message)
      }
    } catch (err) {
      console.log(err)
      alert('Failed to fetch trips')
    }
  }

  const deleteTrip = async id => {
    const confirmDelete = window.confirm('Are you sure you want to delete this trip?')

    if (!confirmDelete) return

    try {
      const token = localStorage.getItem('token')

      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/trips/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      const data = await res.json()

      if (res.ok) {
        alert('Trip deleted successfully')
        getTrips()
      } else {
        alert(data.message)
      }
    } catch (err) {
      console.log(err)
      alert('Failed to delete trip')
    }
  }

  return (
    <div className="myTrips">
      <h2>My Trips</h2>

      {trips.length === 0 ? (
        <h3>No Trips Found</h3>
      ) : (
        <div className="tripGrid">
          {trips.map(trip => (
            <div className="tripCard" key={trip._id}>
              <h3>{trip.destination}</h3>

              <p>
                <strong>Budget:</strong> {trip.budget}
              </p>

              <p>
                <strong>Days:</strong> {trip.days}
              </p>

              <p>
                <strong>People:</strong> {trip.travelers}
              </p>

              <p>
                <strong>Trip Plan:</strong>
              </p>

              <pre>
                {trip.itinerary.length > 250
                  ? trip.itinerary.substring(0, 250) + '...'
                  : trip.itinerary}
              </pre>

              <div className="btnGroup">
                <button
                onClick={() => {
                    alert("Clicked");
                    console.log("Trip:", trip);
                    console.log("ID:", trip._id);
                    navigate(`/trip/${trip._id}`);
                }}
                >
                View
                </button>

                <button
                  className="deleteBtn"
                  onClick={() => deleteTrip(trip._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MyTrips