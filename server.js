const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');
const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cors = require('cors');

const dev = process.env.NODE_ENV !== 'production';
const hostname = '0.0.0.0';
const port = process.env.PORT || 3001;

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();
const expressApp = express();

// Security: Helmet middleware for security headers
expressApp.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:", "https:"],
        connectSrc: ["'self'"],
        fontSrc: ["'self'", "data:"],
        objectSrc: ["'none'"],
        mediaSrc: ["'self'"],
        frameSrc: ["'self'", "https://www.youtube.com"],
      },
    },
    hsts: {
      maxAge: 31536000,
      includeSubDomains: true,
      preload: true,
    },
  })
);

// Security: CORS configuration
expressApp.use(
  cors({
    origin: process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : '*',
    methods: ['GET', 'POST'],
    credentials: true,
  })
);

// Security: Body size limits to prevent payload attacks
expressApp.use(express.json({ limit: '100kb' }));
expressApp.use(express.urlencoded({ extended: true, limit: '100kb' }));

// Security: Global rate limiter (generous limits for browsing)
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per 15 minutes
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});
expressApp.use(globalLimiter);

app.prepare().then(() => {
  expressApp.all('*', async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true);
      await handle(req, res, parsedUrl);
    } catch (err) {
      // Security: Don't expose error details in production
      if (dev) {
        console.error('Error occurred handling', req.url, err);
      } else {
        console.error('Request error:', err.message);
      }
      res.statusCode = 500;
      res.end('Internal server error');
    }
  });

  expressApp
    .once('error', (err) => {
      console.error('Server error:', err);
      process.exit(1);
    })
    .listen(port, hostname, () => {
      console.log(`✅ Secure server ready at http://${hostname}:${port}`);
      console.log(`   Environment: ${dev ? 'development' : 'production'}`);
    });
});
