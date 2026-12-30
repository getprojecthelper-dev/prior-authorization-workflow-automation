import { useEffect, useState } from "react";
import { getRequests, saveDecision } from "./api";

export default function App() {
  const [requests, setRequests] = useState([]);
  const [message, setMessage] = useState("Loading requests...");

  // i load the request list when the screen opens
  useEffect(() => {
    getRequests()
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error("The request list was not an array");
        }
        setRequests(data);
        setMessage("");
      })
      .catch(() => setMessage("Could not load requests."));
  }, []);

  async function recordDecision(requestId, decision) {
    const note = window.prompt("Add a note for the audit trail:");
    if (note === null || note.trim() === "") {
      return;
    }

    try {
      await saveDecision(requestId, decision, note.trim());
      setMessage(`Saved staff action for request ${requestId}.`);
    } catch {
      setMessage("Could not save the staff action.");
    }
  }

  return (
    <main>
      <h1>Prior authorization review</h1>
      {message && <p role="status">{message}</p>}

      {requests.map((request) => (
        <article key={request.id}>
          <h2>Request {request.id} — {request.status}</h2>
          <p>
            Missing documents: {Array.isArray(request.missing_documents)
              ? request.missing_documents.join(", ") || "None listed"
              : "None listed"}
          </p>
          <p>Exception: {request.exception_reason || "None"}</p>
          <button onClick={() => recordDecision(request.id, "approved")}>
            Approve for submission
          </button>
          <button onClick={() => recordDecision(request.id, "needs_more_information")}>
            Request information
          </button>
        </article>
      ))}
    </main>
  );
}