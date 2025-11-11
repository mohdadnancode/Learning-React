import { useEffect, useState } from 'react'

function FetchData() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false)

  function hanndleFetch () {
    setLoading
    fetch("https://dummyjson.com/users")
    .then((res) => res.json())
    .then((data) => {
      setUsers(data.users);
      setLoading(false);
    })
    .catch((err) => {
      console.error("Failed To Fetch", err);
      setLoading(false)
    });
  };

  return (
    <div>
      <button onClick={hanndleFetch}>Fetch Users</button>

      {loading && <h2>Loading...</h2>}

      <ul>
        {users.map((user) => (
          <li key={user.id}>
              {user.id}: {user.firstName} {user.lastName}
          </li>
        ))}
      </ul>
    </div>
  );

}

export default FetchData;
