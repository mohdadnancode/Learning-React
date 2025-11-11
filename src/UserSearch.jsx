import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./UserSearch.css";

function UserSearch() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    setLoading(true);
    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.users);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Failed to fetch", err);
        setLoading(false);
      });
  }, []);

  const filteredUsers = users
    .filter((user) =>
      user.firstName.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOrder === "asc") {
        return a.firstName.localeCompare(b.firstName);
      } else {
        return b.firstName.localeCompare(a.firstName);
      }
    });

  return (
    <div className="container py-4">
      <h2 className="text-center mb-4 fw-bold">User Search</h2>
      <div className="input-group mb-4">
        <span className="input-group-text">🔍</span>
        <input
          type="text"
          className="form-control"
          placeholder="Search user..."
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <select
        className="form-select w-auto"
        onChange={(e) => setSortOrder(e.target.value)}
      >
        <option value="asc">A → Z</option>
        <option value="desc">Z → A</option>
      </select>

      <div className="container mt-3">
        {loading ? (
          <p>Loading...</p>
        ) : filteredUsers.length === 0 ? (
          <p>No users found</p>
        ) : (
          <div className="row g-3">
            {filteredUsers.map((user) => (
              <div key={user.id} className="col-md-4">
                <div className="card shadow-sm p-3">
                  <img
                    src={user.image}
                    alt={user.firstName}
                    className="rounded-circle mx-auto d-block mb-3"
                    style={{
                      width: "80px",
                      height: "80px",
                      objectFit: "cover",
                    }}
                  />

                  <h5 className="fw-semibold mb-1">
                    {user.firstName} {user.lastName}
                  </h5>
                  <small className="text-muted">{user.email}</small>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default UserSearch;
