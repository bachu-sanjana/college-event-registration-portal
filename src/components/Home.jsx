import { useEffect, useState } from "react";

function Home() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/events")
      .then((response) => response.json())
      .then((data) => {
        setEvents(data);
      });
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">🎓 YOUR CAMPUS. YOUR EVENTS.</p>

          <h1>
            Discover. Connect.
            <br />
            <span>Experience.</span>
          </h1>

          <p className="hero-text">
            Find exciting college events, workshops, hackathons and seminars
            happening on your campus.
          </p>

          <div className="hero-buttons">
            <a href="#events" className="primary-btn">
              Explore Events →
            </a>

            <a href="/register" className="secondary-btn">
              Create Account
            </a>
          </div>
        </div>

        <div className="hero-card">
          <div className="calendar-icon">📅</div>

          <h3>Upcoming Events</h3>

          <p>
            Stay updated with everything happening on campus.
          </p>

          {events.slice(0, 2).map((event) => (
            <div className="mini-event" key={event.id}>
              <strong>{event.title}</strong>
              <span>
                {new Date(event.event_date).toLocaleDateString()} •{" "}
                {event.venue}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="events-section" id="events">
        <div className="section-heading">
          <p>WHAT'S HAPPENING</p>

          <h2>Explore Events</h2>

          <span>
            Something exciting is always happening on campus.
          </span>
        </div>

        <div className="event-grid">

          {events.slice(0, 3).map((event) => (
            <div className="event-card" key={event.id}>

              <div className="event-image">
                🎓
              </div>

              <div className="event-info">

                <span className="category">
                  {event.category}
                </span>

                <h3>{event.title}</h3>

                <p>
                  {event.description}
                </p>

                <div className="event-details">

                  <span>
                    📅{" "}
                    {new Date(
                      event.event_date
                    ).toLocaleDateString()}
                  </span>

                  <span>
                    📍 {event.venue}
                  </span>

                </div>

                <button
                  onClick={() =>
                    (window.location.href = `/events/${event.id}`)
                  }
                >
                  View Event →
                </button>

              </div>
            </div>
          ))}

        </div>
      </section>

      <section className="about-section" id="about">

        <div>
          <p className="section-label">
            WHY CAMPUS EVENTS?
          </p>

          <h2>
            Everything happening on campus, in one place.
          </h2>
        </div>

        <div className="features">

          <div>
            <span>🔎</span>
            <h3>Discover</h3>
            <p>Find events based on your interests.</p>
          </div>

          <div>
            <span>⚡</span>
            <h3>Register</h3>
            <p>Reserve your spot in seconds.</p>
          </div>

          <div>
            <span>🎯</span>
            <h3>Participate</h3>
            <p>Never miss an opportunity again.</p>
          </div>

        </div>
      </section>
    </>
  );
}

export default Home;