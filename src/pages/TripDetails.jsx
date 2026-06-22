import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import './TripDetails.css'

const TripDetails = () => {
  const { id } = useParams()

  const [trip, setTrip] = useState(null)

  useEffect(() => {
    getTrip()
  }, [])

  const getTrip = async () => {
    try {
      const token = localStorage.getItem('token')

      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/trips/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      const data = await res.json()
      console.log("Trip API Response:", data);

      if (res.ok) {
        setTrip(data.trip)
      } else {
        alert(data.message)
      }
    } catch (err) {
      console.log(err)
    }
  }

  if (!trip) {
    return <h2 style={{ textAlign: 'center' }}>Loading...</h2>
  }

  return (
    <div className="tripDetails">
      <div className="tripBox">
        <h2>{trip.destination}</h2>

        <p>
          <strong>Budget:</strong> {trip.budget}
        </p>

        <p>
          <strong>Days:</strong> {trip.days}
        </p>

        <p>
          <strong>People:</strong> {trip.travelers}
        </p>

        <h3>Travel Plan</h3>

        <pre>{trip.itinerary}</pre>
      </div>
    </div>
  )
}

export default TripDetails