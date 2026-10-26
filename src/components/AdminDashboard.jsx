import { useEffect, useState } from "react";

function AdminDashboard() {
  const [events, setEvents] = useState([]);
  const [editingEvent, setEditingEvent] = useState(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [venue, setVenue] = useState("");
  const [category, setCategory] = useState("");
  const [capacity, setCapacity] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/events")
      .then((response) => response.json())
      .then((data) => {
        setEvents(data);
      });
  }, []);

  const createEvent = async (e) => {
    e.preventDefault();

    const userId = localStorage.getItem("user_id");

    const response = await fetch("http://localhost:5000/admin/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_id: userId,
        title,
        description,
        event_date: eventDate,
        venue,
        category,
        capacity,
      }),
    });

    const message = await response.text();

    alert(message);

    if (response.ok) {
      setTitle("");
      setDescription("");
      setEventDate("");
      setVenue("");
      setCategory("");
      setCapacity("");

      // Refresh the event list
      fetch("http://localhost:5000/events")
        .then((response) => response.json())
        .then((data) => {
          setEvents(data);
        });
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box">

        <div className="auth-logo">
          Campus<span>Events</span>
        </div>

        <h1>Admin Dashboard</h1>

        <p>Create a new campus event.</p>

        <form onSubmit={createEvent}>

          <label>Event Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter event title"
          />

          <label>Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter event description"
          />

          <label>Event Date</label>
          <input
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
          />

          <label>Venue</label>
          <input
            type="text"
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
            placeholder="Enter venue"
          />

          <label>Category</label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Technology / AI / Cultural"
          />

          <label>Capacity</label>
          <input
            type="number"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            placeholder="Enter capacity"
          />

          <button type="submit">
            Create Event
          </button>

        </form>

        <h2 style={{ marginTop: "40px" }}>
          Manage Events
        </h2>

        {events.map((event) => (
          <div key={event.id} style={{ marginTop: "20px" }}>

            <h3>{event.title}</h3>

            <p>{event.event_date}</p>

            <p>{event.venue}</p>

            <button
  type="button"
  onClick={() => {
    setEditingEvent(event);
  }}
>
  Edit
</button>

            <button
  type="button"
  onClick={async () => {
    const userId = localStorage.getItem("user_id");

    const response = await fetch(
      `http://localhost:5000/admin/events/${event.id}?user_id=${userId}`,
      {
        method: "DELETE",
      }
    );

    const message = await response.text();

    alert(message);

    if (response.ok) {
      setEvents(events.filter((item) => item.id !== event.id));
    }
  }}
>
  Delete
</button>

          </div>
        ))}
        {editingEvent && (
  <div style={{ marginTop: "40px" }}>

    <h2>Edit Event</h2>

    <form
      onSubmit={async (e) => {
        e.preventDefault();

        const userId = localStorage.getItem("user_id");

        const response = await fetch(
          `http://localhost:5000/admin/events/${editingEvent.id}?user_id=${userId}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              title: editingEvent.title,
              description: editingEvent.description,
              event_date: editingEvent.event_date.slice(0, 10),
              venue: editingEvent.venue,
              category: editingEvent.category,
              capacity: editingEvent.capacity,
            }),
          }
        );

        const message = await response.text();

        alert(message);

        if (response.ok) {
          setEditingEvent(null);

          fetch("http://localhost:5000/events")
            .then((response) => response.json())
            .then((data) => {
              setEvents(data);
            });
        }
      }}
    >

      <label>Event Title</label>
      <input
        type="text"
        value={editingEvent.title}
        onChange={(e) =>
          setEditingEvent({
            ...editingEvent,
            title: e.target.value,
          })
        }
      />

      <label>Description</label>
      <input
        type="text"
        value={editingEvent.description}
        onChange={(e) =>
          setEditingEvent({
            ...editingEvent,
            description: e.target.value,
          })
        }
      />

      <label>Event Date</label>
      <input
        type="date"
        value={editingEvent.event_date.slice(0, 10)}
        onChange={(e) =>
          setEditingEvent({
            ...editingEvent,
            event_date: e.target.value,
          })
        }
      />

      <label>Venue</label>
      <input
        type="text"
        value={editingEvent.venue}
        onChange={(e) =>
          setEditingEvent({
            ...editingEvent,
            venue: e.target.value,
          })
        }
      />

      <label>Category</label>
      <input
        type="text"
        value={editingEvent.category}
        onChange={(e) =>
          setEditingEvent({
            ...editingEvent,
            category: e.target.value,
          })
        }
      />

      <label>Capacity</label>
      <input
        type="number"
        value={editingEvent.capacity}
        onChange={(e) =>
          setEditingEvent({
            ...editingEvent,
            capacity: e.target.value,
          })
        }
      />

      <button type="submit">
        Save Changes
      </button>

      <button
        type="button"
        onClick={() => setEditingEvent(null)}
      >
        Cancel
      </button>

    </form>

  </div>
)}

      </div>
    </div>
  );
}

export default AdminDashboard;