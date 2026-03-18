import { create } from 'zustand';
import api from '../services/api';

const useFeedStore = create((set) => ({
  posts: [],
  comments: {},
  loading: false,
  error: null,

  fetchFeed: async () => {
    set({ loading: true, error: null });
    try {
      const response = await api.get('/feed');
      set({ posts: response.data, loading: false });
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to fetch feed';
      set({ error: message, loading: false });
    }
  },

  createPost: async (content, author) => {
    try {
      const response = await api.post('/posts', { content, author });
      set(state => ({ posts: [response.data, ...state.posts] }));
      return true;
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to create post';
      set({ error: message });
      return false;
    }
  },

  likePost: async (postId, userId) => {
    try {
      const response = await api.post(`/posts/${postId}/like`, { userId });
      set(state => ({
        posts: state.posts.map(p => p._id === postId ? response.data : p)
      }));
      return true;
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to like post';
      set({ error: message });
      return false;
    }
  },

  fetchComments: async (postId) => {
    try {
      const response = await api.get(`/comments/${postId}`);
      set(state => ({
        comments: { ...state.comments, [postId]: response.data }
      }));
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to fetch comments';
      set({ error: message });
    }
  },

  createComment: async (postId, content, author) => {
    try {
      const response = await api.post('/comments', { post: postId, content, author });
      set(state => ({
        comments: {
          ...state.comments,
          [postId]: [...(state.comments[postId] || []), response.data]
        }
      }));
      return true;
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to create comment';
      set({ error: message });
      return false;
    }
  }
}));

export default useFeedStore;
