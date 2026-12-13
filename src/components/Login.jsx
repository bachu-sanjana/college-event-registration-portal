function Login() {
  return (
    <div className="auth-page">
      <div className="auth-box">

        <a href="/" className="back-home">← Back to Home</a>

        <div className="auth-logo">
          Campus<span>Events</span>
        </div>

        <h1>Welcome back</h1>
        <p>Login to manage your event registrations.</p>

        <form
          onSubmit={async (e) => {
            e.preventDefault();

            const email = e.target.email.value;
            const password = e.target.password.value;

            const response = await fetch("http://localhost:5000/login", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                email,
                password,
              }),
            });

            if (!response.ok) {
              const errorMessage = await response.text();
              alert(errorMessage);
              return;
            }

            const data = await response.json();

            localStorage.setItem("role", data.role);
            localStorage.setItem("user_id", data.user_id);

            alert(data.message);
            window.location.href = "/";
          }}
        >
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            required
          />

          <button type="submit">Login</button>
        </form>

        <p className="auth-footer">
          Don't have an account? <a href="/register">Register</a>
        </p>

      </div>
    </div>
  );
}

export default Login;