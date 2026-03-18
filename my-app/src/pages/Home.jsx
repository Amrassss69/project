import { useState, useEffect } from 'react';
import useFeedStore from '../store/feedStore';
import useAuthStore from '../store/authStore';
import '../styles/Feed.css';

function Home() {
  const user = useAuthStore((state) => state.user);
  const { posts, comments, fetchFeed, createPost, likePost, fetchComments, createComment } = useFeedStore();

  const [content, setContent] = useState('');
  const [commentText, setCommentText] = useState({});

  useEffect(() => {
    fetchFeed();
  }, [fetchFeed]);

  const handleCreatePost = async () => {
    if (!content.trim()) return;
    const success = await createPost(content, user?.username || 'Anonymous');
    if (success) {
      setContent('');
    }
  };

  const handleLike = async (postId) => {
    await likePost(postId, user?._id || 'user1');
  };

  const handleFetchComments = async (postId) => {
    await fetchComments(postId);
  };

  const handleCreateComment = async (postId) => {
    const text = commentText[postId];
    if (!text?.trim()) return;

    const success = await createComment(postId, text, user?.username || 'Anonymous');
    if (success) {
      setCommentText(prev => ({ ...prev, [postId]: '' }));
    }
  };

  return (
    <div className="app-container">
      <h1 className="glow">📱 Cyber Social</h1>

      {/* CREATE POST */}
      <div className="card">
        <h3>Create Post</h3>
        <textarea
          placeholder="What's on your mind?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button onClick={handleCreatePost} className="btn-primary">
          Post
        </button>
      </div>

      {/* FEED */}
      <h3>📰 Feed</h3>

      {posts.length === 0 && <p>No posts yet...</p>}

      {posts.map((post) => (
        <div key={post._id} className="card">
          <strong className="post-author">{post.author?.username || 'Anonymous'}</strong>
          <p>{post.content}</p>

          <small className="post-time">
            {new Date(post.createdAt).toLocaleString()}
          </small>

          {/* BUTTONS */}
          <div style={{ marginTop: '10px' }}>
            <button
              onClick={() => handleLike(post._id)}
              className="btn-like"
            >
              👍 Like ({post.likes?.length || 0})
            </button>

            <button
              onClick={() => handleFetchComments(post._id)}
              className="btn-secondary"
              style={{ marginLeft: '10px' }}
            >
              💬 Comments
            </button>
          </div>

          {/* COMMENTS */}
          {comments[post._id] && (
            <div className="comments">
              {comments[post._id].map((c) => (
                <div key={c._id} className="comment">
                  <strong>{c.author?.username || 'Anonymous'}:</strong> {c.content}
                </div>
              ))}
            </div>
          )}

          {/* ADD COMMENT */}
          <div style={{ marginTop: '10px', display: 'flex', gap: '8px' }}>
            <input
              placeholder="Write a comment..."
              value={commentText[post._id] || ''}
              onChange={(e) =>
                setCommentText((prev) => ({
                  ...prev,
                  [post._id]: e.target.value
                }))
              }
            />

            <button
              onClick={() => handleCreateComment(post._id)}
              className="btn-primary"
            >
              Send
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Home;
