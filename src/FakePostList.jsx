import React, { useState, useEffect } from 'react';
import axios from 'axios';

function FakePostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  const fetchPosts = () => {
    setLoading(true);
    axios.get('https://dummyjson.com/posts')
      .then(res => {
        setPosts(res.data.posts);
        setLoading(false);
      })
      .catch(err => {
        setError("Failed to fetch posts!");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const filteredPosts = filter === 'all'
    ? posts
    : posts.filter(p => p.userId === parseInt(filter));

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p style={{color:'red'}}>{error}</p>;

  return (
    <div>
      <h2>Fake Posts (from DummyJSON via Axios)</h2>

      {/* Dropdown Filter */}
      <div style={{marginBottom:'10px'}}>
        <label>Filter by User ID: </label>
        <select onChange={e => setFilter(e.target.value)} value={filter}>
          <option value="all">All</option>
          {[1,2,3,4,5].map(id => (
            <option key={id} value={id}>User {id}</option>
          ))}
        </select>
        <button
          onClick={fetchPosts}
          style={{marginLeft:'10px', padding:'5px 15px',
                  backgroundColor:'#007bff', color:'white',
                  border:'none', borderRadius:'4px', cursor:'pointer'}}>
          Refresh
        </button>
      </div>

      {/* Posts Table */}
      <table border="1" cellPadding="8" width="100%">
        <thead style={{backgroundColor:'#dc3545', color:'white'}}>
          <tr>
            <th>ID</th><th>Title</th><th>Body</th><th>User ID</th>
          </tr>
        </thead>
        <tbody>
          {filteredPosts.map(post => (
            <tr key={post.id}>
              <td>{post.id}</td>
              <td>{post.title}</td>
              <td>{post.body}</td>
              <td>{post.userId}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default FakePostList;