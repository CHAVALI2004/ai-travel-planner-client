const BASE_URL = import.meta.env.VITE_API_URL;

const API_URL = `${BASE_URL}/api/trips`;
const AI_API_URL = `${BASE_URL}/api/ai`;

// Get JWT token
const getToken = () => {
  return localStorage.getItem("token");
};

// ========================
// Get all trips
// ========================
export const getTrips = async () => {
  const response = await fetch(API_URL, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch trips");
  }

  return data.trips;
};

// ========================
// Get single trip
// ========================
export const getTrip = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch trip");
  }

  return data.trip;
};

// ========================
// Create trip manually
// ========================
export const createTrip = async (tripData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(tripData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create trip");
  }

  return data.trip;
};

// ========================
// Generate AI Trip
// ========================
export const generateTrip = async (tripData) => {
  const response = await fetch(`${AI_API_URL}/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(tripData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to generate trip");
  }

  return data;
};

// ========================
// Update trip
// ========================
export const updateTrip = async (id, tripData) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(tripData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update trip");
  }

  return data.trip;
};

// ========================
// Delete trip
// ========================
export const deleteTrip = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete trip");
  }

  return data;
};