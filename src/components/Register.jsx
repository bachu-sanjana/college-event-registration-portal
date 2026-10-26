function Register() {
  return (
    <div className="auth-page">
      <div className="auth-box">
        <div className="auth-logo">
          Campus<span>Events</span>
        </div>

        <h1>Create your account</h1>
        <p>Join your campus event community.</p>

        <form
          onSubmit={async (e) => {
            e.preventDefault();

            console.log("FORM SUBMITTED");

            const name = e.target.name.value;
            const email = e.target.email.value;
            const password = e.target.password.value;

            const response = await fetch("http://localhost:5000/register", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                name,
                email,
                password,
              }),
            });

            const message = await response.text();

            alert(message);
            if (response.ok) {
  window.location.href = "/login";
}
          }}
        >
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Create a password"
          />

          <button type="submit">
            Create Account
          </button>
        </form>

        <p className="auth-footer">
           <a href="/" className="back-home">← Back to Home</a>

  <div className="auth-logo">
    Campus<span>Events</span>
  </div>

  <h1>Create your account</h1>
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
}

export default Register;