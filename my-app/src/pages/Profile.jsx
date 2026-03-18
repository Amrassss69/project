import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import useFeedStore from '../store/feedStore';
import '../styles/Profile.css';

function Profile() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const posts = useFeedStore((state) => state.posts.filter(p => p.author?._id === user?._id));
  const { fetchFeed } = useFeedStore();

  useEffect(() => {
    fetchFeed();
  }, [fetchFeed]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) {
    return <div className="app-container"><p>Loading...</p></div>;
  }

  return (
    <div className="app-container">
      <h1 className="glow">👤 Profile</h1>

      {/* PROFILE CARD */}
      <div className="card profile-card">
        <div className="profile-header">
          <h2>{user.username}</h2>
          <p className="profile-email">{user.email}</p>
        </div>

        <div className="profile-stats">
          <div className="stat">
            <strong>{posts.length}</strong>
            <span>Posts</span>
          </div>
          <div className="stat">
            <strong>{user.followers?.length || 0}</strong>
            <span>Followers</span>
          </div>
          <div className="stat">
            <strong>{user.following?.length || 0}</strong>
            <span>Following</span>
          </div>
        </div>

        <button onClick={handleLogout} className="btn-danger">
          🚪 Logout
        </button>
      </div>

      {/* USER'S POSTS */}
      <h3>📝 Your Posts</h3>

      {posts.length === 0 && <p>You haven't posted yet...</p>}

      {posts.map((post) => (
        <div key={post._id} className="card">
          <strong className="post-author">{post.author?.username}</strong>
          <p>{post.content}</p>

          <small className="post-time">
            {new Date(post.createdAt).toLocaleString()}
          </small>

          <div style={{ marginTop: '10px' }}>
            <span className="badge">👍 {post.likes?.length || 0} Likes</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Profile;
