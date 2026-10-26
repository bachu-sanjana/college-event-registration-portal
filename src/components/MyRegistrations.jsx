
import { useEffect, useState } from "react";

function MyRegistrations() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const userId = localStorage.getItem("user_id");

    if (!userId) {
    alert("Please login to view your registrations.");
    window.location.href = "/login";
    return;
  }

    fetch(`http://localhost:5000/my-registrations/${userId}`)
      .then((response) => response.json())
      .then((data) => {
        setEvents(data);
      });
  }, []);

  return (
    <div className="events-page">

      <div className="events-header">
        <p className="section-label">MY REGISTRATIONS</p>

        <h1>Events you're attending</h1>

        <p>
          Here are the events you have registered for.
        </p>
      </div>

      <div className="events-grid">

        {events.map((event) => (
          <div className="event-card" key={event.id}>

            <div className="event-category">
              {event.category}
            </div>

            <h2>{event.title}</h2>

            <p className="event-description">
              {event.description}
            </p>

            <div className="event-details">
              <p>📅 {event.event_date}</p>
              <p>📍 {event.venue}</p>
            </div>

            <button
              className="event-button"
              onClick={() => {
                window.location.href = `/events/${event.id}`;
              }}
            >
              View Event
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default MyRegistrations;