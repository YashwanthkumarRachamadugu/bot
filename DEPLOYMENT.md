# Deployment Guide

Complete guide for deploying the chatbot widget to production.

## Platform-Specific Deployment

### Vercel (Recommended for Next.js)

**Step 1: Push to GitHub**

```bash
cd chatbot-widget
git init
git add .
git commit -m "Initial chatbot widget"
git remote add origin https://github.com/your-repo/chatbot-widget.git
git push origin main
```

**Step 2: Deploy on Vercel**

```bash
npm install -g vercel
vercel
```

**Step 3: Set Environment Variables**

In Vercel Dashboard:
1. Go to Project Settings → Environment Variables
2. Add `OPENAI_API_KEY`
3. Set it for all environments (Production, Preview, Development)

**Step 4: Deploy**

```bash
vercel deploy --prod
```

Your chatbot will be live at `https://your-project.vercel.app`!

### Railway (Simple & Fast)

**Step 1: Connect GitHub**

1. Go to https://railway.app
2. Create new project → GitHub integration
3. Select your repository

**Step 2: Add Environment Variables**

In Railway Dashboard:
- Add `OPENAI_API_KEY` variable

**Step 3: Deploy**

Railway auto-deploys on push to main branch.

### Heroku

**Step 1: Create Heroku App**

```bash
npm install -g heroku
heroku login
heroku create your-chatbot-widget
```

**Step 2: Set Environment Variables**

```bash
heroku config:set OPENAI_API_KEY=sk-your-key-here
```

**Step 3: Deploy**

```bash
git push heroku main
```

### AWS (EC2)

**Step 1: Launch EC2 Instance**

- Ubuntu 22.04 LTS
- t3.small or larger
- Allow ports: 80, 443, 3000

**Step 2: SSH and Setup**

```bash
ssh -i your-key.pem ubuntu@your-instance-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone your repo
git clone https://github.com/your-repo/chatbot-widget.git
cd chatbot-widget

# Install dependencies
npm install

# Set environment variables
echo 'OPENAI_API_KEY=sk-your-key-here' > .env.production.local
```

**Step 3: Run with PM2**

```bash
npm install -g pm2
pm2 start npm --name "chatbot" -- start
pm2 startup
pm2 save
```

**Step 4: Setup Nginx (Reverse Proxy)**

```bash
sudo apt-get install nginx

# Create Nginx config
sudo nano /etc/nginx/sites-available/default
```

Add:
```nginx
server {
  listen 80;
  server_name your-domain.com;

  location / {
    proxy_pass http://localhost:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
  }
}
```

Restart Nginx:
```bash
sudo systemctl restart nginx
```

### Docker Deployment

**Step 1: Create Dockerfile**

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source
COPY . .

# Build Next.js
RUN npm run build

# Set environment
ENV NODE_ENV=production
ENV PORT=3000

# Expose port
EXPOSE 3000

# Start server
CMD ["npm", "start"]
```

**Step 2: Create Docker Compose (optional)**

```yaml
version: '3.8'

services:
  chatbot:
    build: .
    ports:
      - "3000:3000"
    environment:
      - OPENAI_API_KEY=${OPENAI_API_KEY}
      - NODE_ENV=production
    restart: unless-stopped
```

**Step 3: Build and Run**

```bash
# Build image
docker build -t chatbot-widget .

# Run container
docker run -p 3000:3000 \
  -e OPENAI_API_KEY=sk-your-key-here \
  chatbot-widget

# Or with Docker Compose
docker-compose up -d
```

---

## SSL/HTTPS Setup

### Using Let's Encrypt (Free)

```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Generate certificate
sudo certbot certonly --nginx -d your-domain.com

# Auto-renew
sudo systemctl enable certbot.timer
sudo systemctl start certbot.timer
```

### Update Nginx

```nginx
server {
  listen 443 ssl http2;
  server_name your-domain.com;

  ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;

  # ... rest of config
}

# Redirect HTTP to HTTPS
server {
  listen 80;
  server_name your-domain.com;
  return 301 https://$server_name$request_uri;
}
```

---

## Performance Optimization

### 1. Enable Gzip Compression

In `next.config.js`:
```javascript
const nextConfig = {
  compress: true,
  // ... rest of config
};
```

### 2. CDN Configuration

Use Cloudflare for edge caching:
1. Add your domain to Cloudflare
2. Update nameservers
3. Enable Auto Minify, Rocket Loader

### 3. Database Caching (Optional)

For production deployments, consider caching scraped content:

```typescript
// Use Redis for caching
import redis from 'redis';

const client = redis.createClient();

// Cache scraped content for 24 hours
await client.setEx(`scrape:${url}`, 86400, JSON.stringify(content));
```

### 4. Rate Limiting

Add rate limiting middleware:

```typescript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

---

## Monitoring & Logging

### 1. Application Monitoring (Sentry)

```bash
npm install @sentry/nextjs
```

In `next.config.js`:
```javascript
const withSentryConfig = require("@sentry/nextjs/withSentryConfig");

module.exports = withSentryConfig({
  // your config
}, {
  org: "your-org",
  project: "chatbot-widget",
  authToken: process.env.SENTRY_AUTH_TOKEN,
});
```

### 2. Uptime Monitoring

Use services like:
- **UptimeRobot**: https://uptimerobot.com
- **Pingdom**: https://www.pingdom.com
- **Monitron**: https://www.monitron.io

Set up monitoring for:
- `/api/chat` endpoint
- `/api/scrape` endpoint
- Main app URL

### 3. Server Logs

```bash
# View production logs (if using PM2)
pm2 logs

# With Nginx
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log

# With systemd
journalctl -u nginx -f
```

---

## Security Checklist

- [ ] Environment variables secured (never committed)
- [ ] CORS properly configured for your domain
- [ ] API key rate limiting enabled
- [ ] HTTPS/SSL certificate installed
- [ ] Firewall rules configured
- [ ] Database/cache credentials secured
- [ ] Input validation on all API endpoints
- [ ] Regular security updates applied
- [ ] Backups configured

### Security Headers

Add to your hosting provider or Nginx:

```nginx
add_header X-Content-Type-Options "nosniff";
add_header X-Frame-Options "DENY";
add_header X-XSS-Protection "1; mode=block";
add_header Referrer-Policy "no-referrer";
add_header Permissions-Policy "geolocation=(), microphone=(), camera=()";
```

---

## Scaling Considerations

### Database Scaling

As traffic grows, consider:
1. Caching layer (Redis/Memcached)
2. Database replication
3. Connection pooling

### API Scaling

1. Load balancing (Nginx, HAProxy)
2. Multiple instances
3. Message queues (Bull, RabbitMQ)

Example load balancer config:
```nginx
upstream chatbot_backend {
  server localhost:3000;
  server localhost:3001;
  server localhost:3002;
}

server {
  listen 80;
  server_name your-domain.com;

  location / {
    proxy_pass http://chatbot_backend;
    proxy_next_upstream error timeout invalid_header http_500;
  }
}
```

---

## Rollback Procedure

If deployment goes wrong:

### Vercel
```bash
vercel rollback
```

### Manual (EC2/Docker)
```bash
# Get previous version
git checkout HEAD~1

# Rebuild
npm run build
npm start

# Or with Docker
docker pull chatbot-widget:previous
docker run -d -p 3000:3000 chatbot-widget:previous
```

---

## Cost Optimization

### OpenAI API Costs

- **GPT-4**: $0.03 per 1K tokens (input)
- **GPT-3.5-turbo**: $0.0005 per 1K tokens (input)

To reduce costs:
1. Use `gpt-3.5-turbo` instead of `gpt-4`
2. Reduce `max_tokens` value
3. Implement response caching
4. Batch API calls

Example cost optimization:
```typescript
// Use cheaper model
const response = await openai.chat.completions.create({
  model: 'gpt-3.5-turbo',  // Instead of gpt-4
  max_tokens: 300,         // Shorter responses
  // ...
});
```

### Hosting Costs

Estimate monthly costs:
- **Vercel**: Free tier available, Pro starts at $20/month
- **Railway**: Usage-based, ~$10-50/month
- **EC2**: t3.small ~$20/month + data transfer

---

## Backup & Recovery

### Database Backups

```bash
# Regular backups (daily)
0 2 * * * mongodump --archive=/backups/db-$(date +%Y%m%d).archive

# Or with cloud service
aws s3 sync /backups/ s3://your-backup-bucket/
```

### Environment Recovery

Always keep `.env` values:
1. In a secure location (password manager, 1Password, LastPass)
2. In your hosting provider's environment section
3. Not in version control

---

## Production Checklist

Before going live:

- [ ] API key configured and working
- [ ] Environment variables set in production
- [ ] HTTPS/SSL configured
- [ ] Database/cache set up (if needed)
- [ ] Monitoring and alerts configured
- [ ] Backups scheduled
- [ ] Rate limiting enabled
- [ ] Security headers configured
- [ ] Load testing completed
- [ ] Error handling tested
- [ ] Analytics configured
- [ ] Support/feedback mechanism ready

---

## Support & Troubleshooting

### Common Production Issues

| Issue | Solution |
|-------|----------|
| API Key errors | Check env vars with `heroku config` or `vercel env list` |
| Slow responses | Check OpenAI API status, add caching layer |
| High costs | Reduce tokens, use cheaper model, implement caching |
| SSL errors | Renew cert, check Nginx config |
| 502 errors | Check app is running, review logs |

### Getting Help

1. Check logs: `pm2 logs` or cloud provider dashboard
2. Review OpenAI API status: https://status.openai.com
3. Check your internet connection and firewall
4. Test API endpoints directly: `curl http://localhost:3000/api/chat`

---

**Good luck with your deployment! 🚀**
