function Navbar() {
  const isLoggedIn = localStorage.getItem("user_id");
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.removeItem("user_id");
    localStorage.removeItem("role");

    alert("Logged out successfully");
    window.location.href = "/";
  };

  return (
    <nav className="navbar">
      <div className="logo">
        Campus<span>Events</span>
      </div>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/events">Events</a>

        {isLoggedIn && (
          <a href="/my-registrations">My Registrations</a>
        )}

        {role === "admin" && (
          <a href="/admin">Admin Dashboard</a>
        )}

        <a href="/#about">About</a>

        {!isLoggedIn ? (
          <>
            <a href="/login">Login</a>
            <a href="/register" className="nav-register">
              Register
            </a>
          </>
        ) : (
          <button onClick={logout} className="nav-logout">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;