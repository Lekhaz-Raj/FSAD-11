import React, { useState, useEffect } from 'react';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError("Failed to fetch users!");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading users from API...</p>;
  if (error) return <p style={{color:'red'}}>{error}</p>;

  return (
    <div>
      <h2>Users (from JSONPlaceholder API)</h2>
      <table border="1" cellPadding="8" width="100%">
        <thead style={{backgroundColor:'#28a745', color:'white'}}>
          <tr>
            <th>ID</th><th>Name</th>
            <th>Email</th><th>Phone</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserList;