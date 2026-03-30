import React, { useState } from 'react';
import LocalUserList from './LocalUserList';
import UserList from './UserList';
import FakePostList from './FakePostList';

function Dashboard() {
  const [active, setActive] = useState(null);

  const btnStyle = (name) => ({
    padding: '10px 20px',
    margin: '5px',
    backgroundColor: active === name ? '#343a40' : '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '15px'
  });

  return (
    <div style={{maxWidth:'900px', margin:'30px auto',
                 fontFamily:'Arial', padding:'20px'}}>
      <h1 style={{textAlign:'center'}}>📊 API Integration Dashboard</h1>

      {/* Navigation Buttons */}
      <div style={{textAlign:'center', marginBottom:'20px'}}>
        <button style={btnStyle('local')}
          onClick={() => setActive('local')}>
          Local Users
        </button>
        <button style={btnStyle('api')}
          onClick={() => setActive('api')}>
          Users API
        </button>
        <button style={btnStyle('fake')}
          onClick={() => setActive('fake')}>
          Fake API Posts
        </button>
      </div>

      {/* Render Component */}
      <div>
        {active === 'local' && <LocalUserList />}
        {active === 'api' && <UserList />}
        {active === 'fake' && <FakePostList />}
        {active === null &&
          <p style={{textAlign:'center', color:'gray', fontSize:'18px'}}>
            👆 Click a button above to load data
          </p>
        }
      </div>
    </div>
  );
}

export default Dashboard;