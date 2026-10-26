import { useEffect, useState } from "react";

function EventDetails({ eventId }) {
  const [event, setEvent] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/events/${eventId}`)
      .then((response) => response.json())
      .then((data) => {
        setEvent(data);
      });
  }, [eventId]);

  const registerForEvent = async () => {
    const userId = localStorage.getItem("user_id");

    if (!userId) {
      alert("Please login to register for an event.");
      window.location.href = "/login";
      return;
    }

    const response = await fetch(
      `http://localhost:5000/events/${eventId}/register`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: userId,
        }),
      }
    );

    const message = await response.text();

    alert(message);
  };

  if (!event) {
    return (
      <div className="event-details-loading">
        <h2>Loading event...</h2>
      </div>
    );
  }

  return (
    <div className="event-details-page">

      <div className="event-details-card">

        <div className="event-details-top">
          <span className="event-details-category">
            {event.category}
          </span>

          <span className="event-details-seats">
            {event.remaining_seats} seats remaining
          </span>
        </div>

        <h1>{event.title}</h1>

        <p className="event-details-description">
          {event.description}
        </p>

        <div className="event-info-grid">

          <div className="event-info-box">
            <span>📅</span>
            <div>
              <small>Date</small>
              <strong>
                {new Date(event.event_date).toLocaleDateString()}
              </strong>
            </div>
          </div>

          <div className="event-info-box">
            <span>📍</span>
            <div>
              <small>Venue</small>
              <strong>{event.venue}</strong>
            </div>
          </div>

          <div className="event-info-box">
            <span>👥</span>
            <div>
              <small>Seats Available</small>
              <strong>{event.remaining_seats}</strong>
            </div>
          </div>

          <div className="event-info-box">
            <span>🎯</span>
            <div>
              <small>Category</small>
              <strong>{event.category}</strong>
            </div>
          </div>

        </div>

        <button
          className="event-register-btn"
          onClick={registerForEvent}
        >
          Register for Event →
        </button>

        <button
          className="event-back-btn"
          onClick={() => {
            window.location.href = "/events";
          }}
        >
          ← Back to Events
        </button>

      </div>

    </div>
  );
}

export default EventDetails;