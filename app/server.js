const express = require('express');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;

let isReady = false;

// Simulate startup delay
setTimeout(() => {
    isReady = true;
    console.log('✅ Application is ready');
}, 5000);

app.get('/', (req, res) => {
    res.json({
        message: 'Kubernetes Production Demo',
        hostname: os.hostname(),
        platform: os.platform(),
        uptime: process.uptime(),
        memory: {
            used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024) + 'MB',
            total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024) + 'MB'
        },
        env: process.env.NODE_ENV
    });
});

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'healthy',
        timestamp: new Date().toISOString()
    });
});

app.get('/ready', (req, res) => {
    if (isReady) {
        res.status(200).json({
            status: 'ready',
            timestamp: new Date().toISOString()
        });
    } else {
        res.status(503).json({
            status: 'not ready',
            timestamp: new Date().toISOString()
        });
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📊 Hostname: ${os.hostname()}`);
});
