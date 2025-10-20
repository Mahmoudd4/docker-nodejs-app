# Docker Node.js Counter Application

![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)

## 📋 Overview

A containerized web application demonstrating DevOps best practices with Docker, Node.js, Express, and Redis. Features a real-time counter with persistent storage, health checks, and production-ready configuration.

## ✨ Features

- 🐳 **Multi-stage Docker build** for optimized image size
- 📦 **Docker Compose** for multi-container orchestration
- 🔄 **Redis** for state persistence
- ❤️ **Health checks** for both services
- 🔒 **Non-root user** for security
- 📊 **Real-time updates** via REST API
- 🎨 **Modern UI** with gradient design

## 🏗️ Architecture

```
┌─────────────┐      ┌─────────────┐
│   Browser   │ ───> │  Node.js    │
│             │ <─── │   App       │
└─────────────┘      │  (Port 3000)│
                     └──────┬──────┘
                            │
                            ▼
                     ┌─────────────┐
                     │   Redis     │
                     │  (Port 6379)│
                     └─────────────┘
```

## 🚀 Quick Start

### Prerequisites

- Docker installed
- Docker Compose installed

### Run with Docker Compose

```bash
# Clone the repository
git clone https://github.com/Mahmoudd4/docker-nodejs-app.git
cd docker-nodejs-app

# Start the application
docker-compose up -d

# View logs
docker-compose logs -f

# Stop the application
docker-compose down
```

### Run with Docker only

```bash
# Build the image
docker build -t nodejs-counter-app .

# Run Redis
docker run -d --name redis-cache redis:7-alpine

# Run the application
docker run -d -p 3000:3000 \
  --name nodejs-app \
  --link redis-cache:redis \
  -e REDIS_URL=redis://redis:6379 \
  nodejs-counter-app
```

## 🌐 Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

You'll see an interactive counter application with increment, decrement, and reset buttons!

## 📡 API Endpoints

### GET /
Returns the web interface

### GET /health
Health check endpoint
```json
{
  "status": "healthy",
  "timestamp": "2025-10-20T10:30:00.000Z"
}
```

### GET /api/counter
Get current counter value
```json
{
  "count": 42
}
```

### POST /api/increment
Increment the counter by 1

### POST /api/decrement
Decrement the counter by 1

### POST /api/reset
Reset the counter to 0

## 🛠️ Development

### Local Development (without Docker)

```bash
# Install dependencies
npm install

# Start Redis (using Docker)
docker run -d -p 6379:6379 redis:7-alpine

# Start the application
npm start

# Or with auto-reload
npm run dev
```

### Run Tests

```bash
npm test
```

## 📁 Project Structure

```
docker-nodejs-app/
├── app.js                # Main application file
├── package.json          # Node.js dependencies
├── Dockerfile            # Docker image configuration
├── docker-compose.yml    # Multi-container setup
├── .dockerignore        # Docker ignore file
├── .gitignore           # Git ignore file
├── LICENSE              # MIT License
└── README.md            # This file
```

## 🐳 Docker Best Practices Implemented

✅ **Multi-stage builds** - Smaller final image size
✅ **Non-root user** - Enhanced security
✅ **Health checks** - Container monitoring
✅ **Layer caching** - Faster builds
✅ **.dockerignore** - Exclude unnecessary files
✅ **Explicit versions** - Reproducible builds
✅ **Volume mounting** - Data persistence
✅ **Network isolation** - Container networking

## 🔒 Security Features

- Application runs as non-root user (`nodejs:nodejs`)
- Minimal Alpine Linux base image
- Production-only dependencies in final image
- No sensitive data in image layers
- Health checks for monitoring

## 📊 Performance

- **Image Size**: ~150MB (with multi-stage build)
- **Memory Usage**: ~50MB average
- **CPU Usage**: Minimal (<5% idle)
- **Startup Time**: ~2-3 seconds

## 🧪 Testing

```bash
# Test health endpoint
curl http://localhost:3000/health

# Test counter API
curl http://localhost:3000/api/counter

# Increment counter
curl -X POST http://localhost:3000/api/increment

# Check Docker container health
docker inspect --format='{{.State.Health.Status}}' nodejs-app
```

## 📈 Monitoring

View container stats:
```bash
docker stats nodejs-app redis-cache
```

View logs:
```bash
docker logs -f nodejs-app
```

## 🔄 CI/CD Integration

This project is ready for CI/CD integration:

```yaml
# Example GitHub Actions workflow
- name: Build Docker image
  run: docker build -t myapp .

- name: Run tests
  run: docker run myapp npm test

- name: Push to registry
  run: docker push myregistry/myapp:latest
```

## 🌟 Use Cases

- **Portfolio Project**: Demonstrate containerization skills
- **Learning**: Understand Docker multi-container apps
- **Template**: Start for production applications
- **Testing**: CI/CD pipeline testing

## 🤝 Contributing

Contributions welcome! Please submit a pull request.

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 👤 Author

**Mahmoud Hossam**
- LinkedIn: [linkedin.com/in/mah-hossam](https://linkedin.com/in/mah-hossam/)
- GitHub: [@Mahmoudd4](https://github.com/Mahmoudd4)
- Email: Mahmoudhossam1101@gmail.com

## 🙏 Acknowledgments

- Docker Documentation
- Node.js Community
- Redis Team
- DevOps Best Practices

---

⭐ **If you find this project helpful, please star it!**

🚀 **Ready to deploy!** This application demonstrates production-ready containerization practices.
