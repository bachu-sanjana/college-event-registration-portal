import AdminDashboard from "./components/AdminDashboard";
import MyRegistrations from "./components/MyRegistrations";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Login from "./components/Login";
import Register from "./components/Register";
import Events from "./components/Events";
import EventDetails from "./components/EventDetails";

function App() {
  const path = window.location.pathname;

  if (path === "/login") {
    return <Login />;
  }

  if (path === "/register") {
    return <Register />;
  }

  if (path === "/events") {
    return (
      <>
        <Navbar />
        <Events />
      </>
    );
  }
  if (path === "/my-registrations") {
  return (
    <>
      <Navbar />
      <MyRegistrations />
    </>
  );
}
if (path === "/admin") {
  const role = localStorage.getItem("role");

  if (role !== "admin") {
    return (
      <>
        <Navbar />

        <div style={{ padding: "80px", textAlign: "center" }}>
          <h1>Access Denied</h1>
          <p>You do not have permission to access the Admin Dashboard.</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <AdminDashboard />
    </>
  );
}

  if (path.startsWith("/events/")) {
    const eventId = path.split("/")[2];

    return (
      <>
        <Navbar />
        <EventDetails eventId={eventId} />
      </>
    );
  }
  

  return (
    <>
      <Navbar />
      <Home />
    </>
  );
}

export default App;