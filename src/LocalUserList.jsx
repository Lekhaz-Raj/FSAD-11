import React, { useState, useEffect } from 'react';

function LocalUserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/users.json')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError("Failed to load local users!");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading local users...</p>;
  if (error) return <p style={{color:'red'}}>{error}</p>;

  return (
    <div>
      <h2>Local Users (from JSON file)</h2>
      <table border="1" cellPadding="8" width="100%">
        <thead style={{backgroundColor:'#007bff', color:'white'}}>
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

export default LocalUserList;