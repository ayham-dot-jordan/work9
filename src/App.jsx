import { useState, useEffect } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [users, setUsers] = useState([]);

  const increaseCount = () => {
    const newCount = count + 1;
    console.log("Count after increase:", newCount);
    setCount(newCount);
  };

  const decreaseCount = () => {
    const newCount = count - 1;
    console.log("Count after decrease:", newCount);
    setCount(newCount);
  };

  useEffect(() => {
    const myUsers = [
      { id: 1, name: "Ayham" },
      { id: 2, name: "Ahmad" },
      { id: 3, name: "Omar" },
      { id: 4, name: "Ali" }
    ];

    console.log("Users loaded:", myUsers);
    setUsers(myUsers);
  }, []);

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">React Work</h1>

      <div className="card p-4 mb-4 shadow-sm">
        <h3 className="mb-3">State Hook</h3>
        <p className="mb-3">Count: {count}</p>

        <div>
          <button
            className="btn btn-primary me-2"
            onClick={increaseCount}
          >
            Increase
          </button>

          <button
            className="btn btn-outline-secondary"
            onClick={decreaseCount}
          >
            Decrease
          </button>
        </div>
      </div>

      <div className="card p-4 shadow-sm">
        <h3 className="mb-3">Effect Hook</h3>
        <p className="mb-3">Users List:</p>

        <ul className="list-group">
          {users.map((user) => (
            <li key={user.id} className="list-group-item">
              {user.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;