import { useState } from "react";
import "./index.css";

export default function App() {
  const [page, setPage] = useState("login");
  const [token, setToken] = useState(null);

  return (
    <div className="container">
      <header className="header">
        <h1>📚 Mini Library System</h1>

        <nav>
          <button onClick={() => setPage("login")}>Login</button>
          <button onClick={() => setPage("books")}>Books</button>
        </nav>
      </header>

      <div className="content">
        {page === "login" && (
          <Login setToken={setToken} setPage={setPage} />
        )}

        {page === "books" && <Books token={token} />}
      </div>
    </div>
  );
}

/* ---------------- LOGIN ---------------- */
function Login({ setToken, setPage }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const formData = new URLSearchParams();
    formData.append("username", username);
    formData.append("password", password);

    try {
      const res = await fetch(
        "http://localhost:8000/api/v1/users/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: formData,
        }
      );

      if (!res.ok) {
        alert("Login failed ❌");
        return;
      }

      const data = await res.json();

      console.log("TOKEN:", data.access_token);

      setToken(data.access_token);
      alert("Login successful ✅");

      // move to books page automatically
      setPage("books");
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div className="card">
      <h2>Login</h2>

      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="primary" onClick={handleLogin}>
        Login
      </button>

      <button className="secondary">Register</button>
    </div>
  );
}

/* ---------------- BOOKS ---------------- */
function Books({ token }) {
  const books = [
    { id: 1, title: "Harry Potter", author: "J.K. Rowling" },
    { id: 2, title: "Atomic Habits", author: "James Clear" },
    { id: 3, title: "Rich Dad Poor Dad", author: "Robert Kiyosaki" },
  ];

  return (
    <div>
      {!token && (
        <p style={{ color: "red" }}>
          ⚠ You are not logged in (token missing)
        </p>
      )}

      <div className="grid">
        {books.map((b) => (
          <div key={b.id} className="bookCard">
            <h3>{b.title}</h3>
            <p>{b.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}