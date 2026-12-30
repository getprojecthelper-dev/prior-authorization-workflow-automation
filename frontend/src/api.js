const API_URL = "http://localhost:8000";

// i get the requests the staff need to review
export async function getRequests() {
  const response = await fetch(`${API_URL}/api/requests`);
  if (!response.ok) {
    throw new Error("Could not load requests");
  }

  return response.json();
}

// i send the staff action and note to the backend
export async function saveDecision(requestId, decision, note) {
  const response = await fetch(
    `${API_URL}/api/requests/${requestId}/staff-decision`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ decision, note })
    }
  );

  if (!response.ok) {
    throw new Error("Could not save the decision");
  }

  return response.json();
}