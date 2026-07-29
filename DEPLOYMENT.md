# 🌐 Deployment Guide

This guide covers deploying the Amazona e-commerce platform to production environments.

## Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Database backed up and migrated
- [ ] SSL/HTTPS certificate obtained
- [ ] Payment gateway live credentials set
- [ ] Email service configured
- [ ] Error logging and monitoring set up
- [ ] Performance optimization completed
- [ ] Security audit passed

## Environment Setup

### Production Environment Variables

```env
# Production URLs
FRONTEND_URL=https://yourdomain.com
BACKEND_URL=https://api.yourdomain.com

# Security
JWT_SECRET=your-long-secure-random-string-min-32-chars
NODE_ENV=production

# Database (Production MongoDB)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/amazona?retryWrites=true&w=majority

# Payment Gateways (LIVE KEYS)
PAYPAL_CLIENT_ID=your_live_paypal_client_id
RAZORPAY_KEY_ID=your_live_razorpay_key_id
RAZORPAY_KEY_SECRET=your_live_razorpay_key_secret
STRIPE_SECRET_KEY=sk_live_your_stripe_live_secret_key
STRIPE_PUBLISHABLE_KEY=pk_live_your_stripe_live_publishable_key

# Google Services
GOOGLE_API_KEY=your_production_google_api_key

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Email Service
MAILGUN_DOMAIN=your_production_domain
MAILGUN_API_KEY=your_production_api_key

# AI Service
ANTHROPIC_API_KEY=your_production_anthropic_key
```

## Deployment Options

### Option 1: Railway.app (Recommended for beginners)

1. **Create Railway Account**
   - Sign up at https://railway.app
   - Connect GitHub repository

2. **Configure Environment**
   - Set environment variables in Railway dashboard
   - Connect MongoDB Atlas database

3. **Deploy**
   - Railway auto-deploys on push to main branch
   - Domain provided automatically

### Option 2: Heroku + Vercel

#### Backend Deployment (Heroku)

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create your-app-name

# Add environment variables
heroku config:set JWT_SECRET=your_secret
heroku config:set MONGODB_URI=your_mongodb_uri
# ... set all other variables

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

#### Frontend Deployment (Vercel)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd frontend
vercel --prod

# Configure environment variables in Vercel dashboard
# Update REACT_APP_API_URL to your backend URL
```

### Option 3: AWS (EC2 + RDS)

#### Setup EC2 Instance
```bash
# Connect to EC2 instance
ssh -i your-key.pem ec2-user@your-instance-ip

# Update system
sudo yum update -y

# Install Node.js
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs

# Clone repository
git clone <repo-url>
cd mern-amazona-updated

# Install dependencies
cd backend && npm install
cd ../frontend && npm install

# Build frontend
npm run build

# Start backend with PM2
sudo npm install -g pm2
cd ../backend
pm2 start server.js --name amazona
pm2 startup
pm2 save
```

#### Configure RDS Database
1. Create RDS instance with MongoDB compatible engine
2. Get connection string from RDS dashboard
3. Update MONGODB_URI in environment variables

#### Setup Nginx Reverse Proxy
```bash
# Install Nginx
sudo yum install -y nginx

# Create config file
sudo nano /etc/nginx/conf.d/amazona.conf
```

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    # Redirect to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    ssl_certificate /path/to/certificate.crt;
    ssl_certificate_key /path/to/private.key;

    # Frontend
    location / {
        root /home/ec2-user/mern-amazona-updated/frontend/build;
        try_files $uri /index.html;
    }

    # Backend API
    location /api/ {
        proxy_pass http://localhost:4000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Start Nginx
sudo systemctl start nginx
sudo systemctl enable nginx
```

### Option 4: Docker Deployment

#### Create Dockerfile
```dockerfile
# Backend Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY backend/package*.json ./
RUN npm ci

COPY backend/ .

EXPOSE 4000

CMD ["npm", "start"]
```

#### Docker Compose
```yaml
version: '3.8'

services:
  mongo:
    image: mongo:6
    ports:
      - "27017:27017"
    environment:
      MONGO_INITDB_DATABASE: amazona
    volumes:
      - mongo_data:/data/db

  backend:
    build: ./backend
    ports:
      - "4000:4000"
    environment:
      MONGODB_URI: mongodb://mongo:27017/amazona
      NODE_ENV: production
      JWT_SECRET: ${JWT_SECRET}
      # ... other env vars
    depends_on:
      - mongo

  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    depends_on:
      - backend

volumes:
  mongo_data:
```

```bash
# Deploy with Docker Compose
docker-compose up -d
```

## Performance Optimization

### Frontend Optimization
```bash
# Create optimized production build
cd frontend
npm run build

# Analyze bundle size
npm install -g webpack-bundle-analyzer
```

### Backend Optimization
```javascript
// Enable gzip compression
import compression from 'compression';
app.use(compression());

// Implement caching headers
app.use((req, res, next) => {
  res.set('Cache-Control', 'public, max-age=300');
  next();
});
```

## Monitoring & Logging

### Setup Error Tracking (Sentry)
```bash
npm install @sentry/node
```

```javascript
import * as Sentry from "@sentry/node";

Sentry.init({ dsn: process.env.SENTRY_DSN });
app.use(Sentry.Handlers.errorHandler());
```

### Setup Application Performance Monitoring (New Relic)
```bash
npm install newrelic
```

Create `newrelic.js`:
```javascript
exports.config = {
  app_name: ['Amazona'],
  license_key: process.env.NEW_RELIC_LICENSE_KEY,
  logging: {
    level: 'info'
  }
};
```

## SSL/HTTPS Setup

### Using Let's Encrypt (Free)

```bash
# Install Certbot
sudo yum install -y certbot python3-certbot-nginx

# Get certificate
sudo certbot certonly --nginx -d yourdomain.com

# Auto-renewal
sudo systemctl enable certbot.timer
sudo systemctl start certbot.timer
```

## Database Backups

### MongoDB Atlas Automated Backups
- Enabled by default on paid plans
- Configure backup frequency in Atlas dashboard
- Download backups as needed

### Manual Backup
```bash
# Backup
mongodump --uri "mongodb+srv://user:pass@cluster.mongodb.net/amazona" --archive=backup.archive

# Restore
mongorestore --uri "mongodb+srv://user:pass@cluster.mongodb.net/amazona" --archive=backup.archive
```

## SSL/TLS Configuration

### HTTPS Only
```javascript
// In server.js
app.use((req, res, next) => {
  if (req.header('x-forwarded-proto') !== 'https') {
    res.redirect(`https://${req.header('host')}${req.url}`);
  } else {
    next();
  }
});
```

## Security Hardening

### Update Dependencies
```bash
# Check for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix

# Update packages
npm update
```

### Rate Limiting
```bash
npm install express-rate-limit
```

```javascript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

### CORS Configuration
```javascript
import cors from 'cors';

app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));
```

## Post-Deployment

- [ ] Test all payment flows
- [ ] Verify email notifications
- [ ] Check AI recommendations
- [ ] Test Google Maps integration
- [ ] Monitor error logs
- [ ] Load testing
- [ ] Security penetration testing
- [ ] Performance benchmarking

## Rollback Procedure

If deployment fails:

```bash
# Using Git
git revert <commit-hash>
git push production main

# Using Docker
docker pull yourimage:previous-version
docker run -d yourimage:previous-version
```

## Monitoring Dashboard

Setup monitoring for:
- API response times
- Error rates
- Database connection pool
- CPU and memory usage
- Payment transaction success rate
- User authentication metrics

## Support & Troubleshooting

### Common Deployment Issues

**Issue**: Cannot connect to MongoDB
- Verify connection string in .env
- Check IP whitelist in MongoDB Atlas
- Ensure network connectivity

**Issue**: Payment gateway not working
- Verify live credentials are set
- Check webhook configurations
- Ensure HTTPS is enabled

**Issue**: Email notifications not sending
- Verify Mailgun domain and API key
- Check sender email configuration
- Review email logs in Mailgun dashboard

---

**For questions or issues, please refer to the main README.md**
