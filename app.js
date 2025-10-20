const express = require('express');
const redis = require('redis');
const app = express();
const port = process.env.PORT || 3000;

// Redis client setup
const redisClient = redis.createClient({
  url: process.env.REDIS_URL || 'redis://redis:6379'
});

redisClient.on('error', (err) => console.log('Redis Client Error', err));
redisClient.on('connect', () => console.log('Connected to Redis'));

// Connect to Redis
redisClient.connect();

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Routes
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>DevOps Demo App</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          max-width: 800px;
          margin: 50px auto;
          padding: 20px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }
        .container {
          background: rgba(255, 255, 255, 0.1);
          padding: 30px;
          border-radius: 10px;
          backdrop-filter: blur(10px);
        }
        h1 { text-align: center; }
        .counter {
          text-align: center;
          font-size: 48px;
          margin: 30px 0;
          font-weight: bold;
        }
        button {
          display: block;
          width: 200px;
          margin: 10px auto;
          padding: 15px;
          font-size: 16px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          background: white;
          color: #667eea;
          font-weight: bold;
        }
        button:hover {
          transform: scale(1.05);
          transition: 0.3s;
        }
        .info {
          margin-top: 30px;
          text-align: center;
          font-size: 14px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>🚀 DevOps Demo Application</h1>
        <p style="text-align: center;">Built with Node.js, Redis, and Docker</p>
        <div class="counter" id="counter">Loading...</div>
        <button onclick="increment()">➕ Increment</button>
        <button onclick="decrement()">➖ Decrement</button>
        <button onclick="reset()">🔄 Reset</button>
        <div class="info">
          <p>This app demonstrates:</p>
          <p>✅ Containerization with Docker</p>
          <p>✅ Multi-container orchestration</p>
          <p>✅ State persistence with Redis</p>
          <p>✅ CI/CD pipeline integration</p>
        </div>
      </div>
      <script>
        async function updateCounter() {
          const response = await fetch('/api/counter');
          const data = await response.json();
          document.getElementById('counter').textContent = data.count;
        }

        async function increment() {
          await fetch('/api/increment', { method: 'POST' });
          updateCounter();
        }

        async function decrement() {
          await fetch('/api/decrement', { method: 'POST' });
          updateCounter();
        }

        async function reset() {
          await fetch('/api/reset', { method: 'POST' });
          updateCounter();
        }

        // Update counter on load
        updateCounter();
      </script>
    </body>
    </html>
  `);
});

app.get('/api/counter', async (req, res) => {
  try {
    let count = await redisClient.get('counter');
    if (count === null) {
      count = 0;
      await redisClient.set('counter', count);
    }
    res.json({ count: parseInt(count) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/increment', async (req, res) => {
  try {
    const count = await redisClient.incr('counter');
    res.json({ count });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/decrement', async (req, res) => {
  try {
    const count = await redisClient.decr('counter');
    res.json({ count });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/reset', async (req, res) => {
  try {
    await redisClient.set('counter', 0);
    res.json({ count: 0 });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.listen(port, () => {
  console.log(`✅ Server running on port ${port}`);
  console.log(`🌐 Visit: http://localhost:${port}`);
});
