import { useEffect, useState } from "react";

function Events() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/events")
      .then((response) => response.json())
      .then((data) => {
        setEvents(data);
      });
  }, []);

  return (
    <div className="events-page">

      <div className="events-header">
        <p className="section-label">CAMPUS EVENTS</p>
        <h1>Discover what's happening</h1>
        <p>
          Explore workshops, hackathons, cultural events and more happening
          around campus.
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
              <p>👥 {event.remaining_seats} seats remaining</p>
            </div>

            <button
  className="event-button"
  onClick={() => {
    window.location.href = `/events/${event.id}`;
  }}
>
  View Details
</button>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Events;