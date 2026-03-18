# 📱 Cyber Social - Full Stack Social Media App

A modern social media application built with React, Express, MongoDB, and Redis, featuring user authentication, real-time feed updates, and containerized deployment.

## 🚀 Project Structure

```
BIY DAALT 3SARIIN16ND/
├── backend/               # Express.js API server
│   ├── routes/           # API routes
│   ├── models/           # MongoDB models
│   ├── middleware/       # Auth & cache middleware
│   ├── Dockerfile        # Backend container
│   └── server.js         # Entry point
├── my-app/               # React + Vite frontend
│   ├── src/
│   │   ├── pages/       # Login, Signup, Home, Profile
│   │   ├── stores/      # Zustand state management
│   │   ├── services/    # API service layer
│   │   ├── components/  # Reusable components
│   │   └── styles/      # CSS styling
│   ├── Dockerfile       # Frontend container
│   └── nginx.conf       # Nginx configuration
├── docker-compose.yml   # Container orchestration
└── README.md           # This file
```

## 🛠 Tech Stack

### Backend
- **Node.js & Express** - REST API
- **MongoDB** - NoSQL database
- **Redis** - Caching & message queues
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Bull** - Job queue for notifications

### Frontend
- **React 19** - UI framework
- **Vite** - Fast build tool
- **Zustand** - State management
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Cypress** - E2E testing (optional)

## 📋 Prerequisites

### Local Development
- Node.js 18+ & npm/yarn
- MongoDB (local or Docker)
- Redis (local or Docker)

### Docker Deployment
- Docker & Docker Compose

## 🔧 Installation

### Option 1: Local Development

#### Backend Setup
```bash
# Install dependencies
npm install

# Create .env file (or copy from .env.example)
cp backend/.env.example backend/.env.local

# Update credentials in backend/.env.local
MONGO_URI=mongodb://localhost:27017/social-app
JWT_SECRET=your_secret_key_here

# Start MongoDB & Redis (if not running)
# Option A: Docker
docker run -d -p 27017:27017 --name mongodb mongo:7
docker run -d -p 6379:6379 --name redis redis:7-alpine

# Option B: Local installation
# Follow MongoDB and Redis installation guides

# Start backend server
node backend/server.js
# Backend runs on http://localhost:5000
```

#### Frontend Setup
```bash
cd my-app

# Install dependencies
npm install

# Create .env.local (or copy from .env.example)
cp .env.example .env.local

# Start development server
npm run dev
# Frontend runs on http://localhost:5173
```

### Option 2: Docker Compose

```bash
# Build and start all services
docker-compose up -d

# Services will be available at:
# - Frontend: http://localhost:3000
# - Backend API: http://localhost:5000/api
# - MongoDB: localhost:27017
# - Redis: localhost:6379

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Remove data volumes (caution: deletes database)
docker-compose down -v
```

## 🔐 Environment Variables

### Backend (.env.local)
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/social-app
JWT_SECRET=your_secret_key_here
REDIS_PORT=6379
NODE_ENV=development
```

### Frontend (.env.local)
```env
VITE_API_URL=http://localhost:5000/api
```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires JWT)

### Posts
- `GET /api/feed` - Get all posts
- `POST /api/posts` - Create post (requires JWT)
- `POST /api/posts/:id/like` - Like a post

### Comments
- `GET /api/comments/:postId` - Get comments for post
- `POST /api/comments` - Create comment (requires JWT)

## 🔑 Authentication Flow

1. User registers/logs in via frontend
2. Backend verifies credentials and returns JWT token
3. Frontend stores token in localStorage
4. Subsequent requests include JWT in Authorization header
5. Backend validates token on protected routes
6. Token auto-revokes after 7 days

## 🎨 Features

✅ User authentication with JWT
✅ Create, read, and like posts
✅ Comment on posts
✅ User profiles with post history
✅ Follower/following system
✅ Redis caching for feed performance
✅ Real-time notifications (Bull queues)
✅ Responsive cyberpunk UI
✅ Docker containerization
✅ Protected routes on frontend

## 🚀 Deployment

### Production Build

#### Frontend
```bash
cd my-app
npm run build
# dist/ directory contains production build
```

#### Backend
```bash
npm install --production
NODE_ENV=production node backend/server.js
```

### Docker Production Deployment

```bash
docker-compose -f docker-compose.yml up -d
```

## 🧪 Testing

### Frontend Tests
```bash
cd my-app
npm run lint
```

### Manual Testing
1. Navigate to http://localhost:3000
2. Sign up with test credentials
3. Create a post
4. Like and comment on posts
5. Check profile page

## 📝 Usage Examples

### Create a Post
```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"content": "Hello World", "author": "testuser"}'
```

### Get Feed
```bash
curl http://localhost:5000/api/feed
```

### Like a Post
```bash
curl -X POST http://localhost:5000/api/posts/{postId}/like \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"userId": "user123"}'
```

## 🐛 Troubleshooting

### MongoDB Connection Failed
- Ensure MongoDB is running: `docker ps | grep mongodb`
- Check MONGO_URI in .env file
- Verify network connectivity

### Redis Connection Failed
- Ensure Redis is running: `docker ps | grep redis`
- Check REDIS_PORT in .env file

### Frontend API 404 Errors
- Verify backend is running on correct port
- Check VITE_API_URL in frontend .env
- Ensure CORS is enabled on backend

### Docker Build Fails
- Clear Docker cache: `docker system prune`
- Rebuild images: `docker-compose build --no-cache`

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/amazing-feature`
2. Commit your changes: `git commit -m 'Add amazing feature'`
3. Push to branch: `git push origin feature/amazing-feature`
4. Open a pull request

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Author

Created as a learning project in full-stack development.

## 🔗 Repository

[GitHub Repository](https://github.com/yourusername/BIY-DAALT-3sariin16nd)

---

**Last Updated:** March 2026
**Version:** 1.0.0
