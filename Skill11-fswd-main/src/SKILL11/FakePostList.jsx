import { useEffect, useState } from "react";
import axios from "axios";

function FakePostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await axios.get("https://dummyjson.com/posts");
      setPosts(res.data.posts);
      setLoading(false);
    } catch (err) {
      setError("Error fetching posts");
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="container">
      <h2>Fake API Posts</h2>

      <button className="btn" onClick={loadData}>Refresh</button>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && posts.map(post => (
        <div key={post.id} className="card">
          <p><b>Title:</b> {post.title}</p>
          <p><b>Body:</b> {post.body}</p>
        </div>
      ))}
    </div>
  );
}

export default FakePostList;