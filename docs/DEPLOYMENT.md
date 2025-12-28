# Saudi Horizon Deployment Guide

Complete guide for deploying the Saudi Horizon B2B marketplace platform to production environments.

## Prerequisites

### System Requirements
- **Node.js**: v18.0.0 or higher
- **MongoDB**: v5.0 or higher
- **Nginx**: For reverse proxy (recommended)
- **SSL Certificate**: For HTTPS (required for production)
- **Domain Name**: Configured DNS pointing to your server

### Infrastructure Options
- **VPS/Cloud Server**: DigitalOcean, AWS EC2, Google Cloud Compute Engine
- **Container Platform**: Docker with orchestration (Docker Compose, Kubernetes)
- **Database**: MongoDB Atlas, AWS DocumentDB, or self-hosted MongoDB

## Environment Setup

### 1. Server Preparation

#### Ubuntu/Debian
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install MongoDB
sudo apt-get install gnupg
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Install Nginx
sudo apt install nginx -y
sudo systemctl start nginx
sudo systemctl enable nginx
```

#### Docker Setup (Alternative)
```bash
# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/download/v2.17.2/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

### 2. Application Setup

#### Clone and Install
```bash
# Clone repository
git clone https://github.com/your-org/machinehub.git
cd machinehub

# Install dependencies
npm install
```

#### Environment Configuration
Create production environment file:

```bash
cp server/.env.example server/.env
```

Edit `server/.env` with production values:

```env
# Database
DATABASE_URL=mongodb://localhost:27017/machinehub_prod

# Server
PORT=3000
NODE_ENV=production

# JWT Secrets (Generate strong random strings)
JWT_SECRET=your-super-secure-jwt-secret-here
REFRESH_TOKEN_SECRET=your-super-secure-refresh-secret-here

# Authentication
AUTH_STRATEGY=email

# OAuth (if using OAuth)
# PYTHAGORA_IDP_URL=https://your-idp.com
# OAUTH_CLIENT_ID=your-client-id
# OAUTH_CLIENT_SECRET=your-client-secret

# AI Services
OPENAI_API_KEY=your-openai-api-key
ANTHROPIC_API_KEY=your-anthropic-api-key

# Email (for notifications)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# File Uploads
UPLOAD_PATH=/var/www/machinehub/uploads
MAX_FILE_SIZE=10485760

# Security
CORS_ORIGIN=https://yourdomain.com
SESSION_SECRET=your-session-secret-here
```

### 3. Database Setup

#### MongoDB Configuration
```bash
# Create database and user
mongosh
use machinehub_prod
db.createUser({
  user: 'machinehub',
  pwd: 'secure-password-here',
  roles: ['readWrite']
})
```

#### Database Initialization
```bash
# Run database migrations/initialization
cd server
npm run init-db
```

## Build and Deploy

### Development Build
```bash
# Build shared modules
npm run shared-build

# Build client for production
cd client
npm install
npm run build

# Build server
cd ../server
npm install
npm run build
```

### Production Deployment

#### Option 1: Systemd Service
```bash
# Create systemd service file
sudo nano /etc/systemd/system/machinehub.service
```

```ini
[Unit]
Description=Saudi Horizon Application
After=network.target mongod.service

[Service]
Type=simple
User=ubuntu
WorkingDirectory=/var/www/machinehub
ExecStart=/usr/bin/npm start
Restart=always
RestartSec=10
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target
```

```bash
# Enable and start service
sudo systemctl daemon-reload
sudo systemctl enable machinehub
sudo systemctl start machinehub

# Check status
sudo systemctl status machinehub
```

#### Option 2: PM2 Process Manager
```bash
# Install PM2 globally
sudo npm install -g pm2

# Start application with PM2
cd /var/www/machinehub
pm2 start npm --name "machinehub" -- start

# Save PM2 configuration
pm2 save
pm2 startup
```

#### Option 3: Docker Deployment
Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  machinehub:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=mongodb://mongodb:27017/machinehub
    depends_on:
      - mongodb
    restart: unless-stopped

  mongodb:
    image: mongo:6.0
    volumes:
      - mongodb_data:/data/db
    restart: unless-stopped

volumes:
  mongodb_data:
```

```bash
# Build and start
docker-compose up -d --build
```

## Nginx Configuration

### Reverse Proxy Setup
```bash
sudo nano /etc/nginx/sites-available/machinehub
```

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    # SSL Configuration
    ssl_certificate /path/to/your/certificate.crt;
    ssl_certificate_key /path/to/your/private.key;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    # Security headers
    add_header X-Frame-Options DENY;
    add_header X-Content-Type-Options nosniff;
    add_header X-XSS-Protection "1; mode=block";
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;

    # Proxy to application
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;

        # Timeout settings
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Static file serving (optional optimization)
    location /static/ {
        alias /var/www/machinehub/client/dist/static/;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # API rate limiting
    location /api/ {
        limit_req zone=api burst=20 nodelay;
        proxy_pass http://localhost:3000;
        # ... other proxy settings
    }
}

# Rate limiting zones
limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
limit_req_zone $binary_remote_addr zone=auth:10m rate=5r/m;
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/machinehub /etc/nginx/sites-enabled/

# Test configuration
sudo nginx -t

# Reload Nginx
sudo systemctl reload nginx
```

## SSL Certificate Setup

### Let's Encrypt (Free)
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Obtain certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Automatic renewal (runs twice daily)
sudo crontab -e
# Add: 0 12 * * * /usr/bin/certbot renew --quiet
```

### Custom Certificate
Place your certificate files in `/etc/ssl/certs/` and private key in `/etc/ssl/private/`.

## Monitoring and Logging

### Application Logs
```bash
# View application logs
sudo journalctl -u machinehub -f

# PM2 logs
pm2 logs machinehub

# Docker logs
docker-compose logs -f machinehub
```

### Database Monitoring
```bash
# MongoDB logs
sudo tail -f /var/log/mongodb/mongod.log

# Database status
mongosh --eval "db.serverStatus()"
```

### Health Checks
Create health check endpoint in your application:

```javascript
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});
```

### Monitoring Tools
- **PM2 Monitoring**: `pm2 monit`
- **Grafana + Prometheus**: For advanced monitoring
- **MongoDB Compass**: Database monitoring
- **Nginx Amplify**: Web server monitoring

## Backup Strategy

### Database Backup
```bash
# Create backup script
sudo nano /usr/local/bin/backup-machinehub.sh
```

```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/var/backups/machinehub"
DB_NAME="machinehub_prod"

# Create backup directory
mkdir -p $BACKUP_DIR

# Database backup
mongodump --db $DB_NAME --out $BACKUP_DIR/$DATE

# Compress backup
tar -czf $BACKUP_DIR/$DATE.tar.gz -C $BACKUP_DIR $DATE

# Remove uncompressed backup
rm -rf $BACKUP_DIR/$DATE

# Keep only last 7 days
find $BACKUP_DIR -name "*.tar.gz" -mtime +7 -delete

echo "Backup completed: $BACKUP_DIR/$DATE.tar.gz"
```

```bash
# Make executable and schedule
sudo chmod +x /usr/local/bin/backup-machinehub.sh
sudo crontab -e
# Add: 0 2 * * * /usr/local/bin/backup-machinehub.sh
```

### File Backup
```bash
# Backup uploads directory
rsync -av /var/www/machinehub/uploads /var/backups/machinehub/files/
```

## Security Considerations

### Server Hardening
```bash
# Disable root login
sudo sed -i 's/#PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config
sudo systemctl restart sshd

# Install fail2ban
sudo apt install fail2ban -y

# Configure firewall
sudo ufw enable
sudo ufw allow ssh
sudo ufw allow 'Nginx Full'
```

### Application Security
- Keep dependencies updated
- Use environment variables for secrets
- Implement rate limiting
- Enable HTTPS only
- Regular security audits

## Scaling Considerations

### Horizontal Scaling
- Load balancer (Nginx, HAProxy)
- Multiple application instances
- MongoDB replica set
- Redis for session storage

### Performance Optimization
- Enable gzip compression
- Implement caching (Redis, CDN)
- Database indexing
- Code minification
- Image optimization

## Troubleshooting

### Common Issues

#### Application Won't Start
```bash
# Check logs
sudo journalctl -u machinehub -n 50

# Check environment variables
cd /var/www/machinehub/server
node -e "console.log(require('dotenv').config())"

# Test database connection
mongosh --eval "db.stats()"
```

#### Database Connection Issues
```bash
# Check MongoDB status
sudo systemctl status mongod

# Test connection
mongosh mongodb://localhost:27017/machinehub_prod
```

#### Nginx Issues
```bash
# Test configuration
sudo nginx -t

# Check error logs
sudo tail -f /var/log/nginx/error.log
```

### Performance Issues
- Monitor memory usage with `htop`
- Check database slow queries
- Enable query profiling in MongoDB
- Use PM2 clustering for multi-core utilization

## Maintenance

### Updates
```bash
# Update application
cd /var/www/machinehub
git pull origin main
npm run shared-build
npm run client-install && cd client && npm run build
npm run server-install && cd ../server && npm run build
sudo systemctl restart machinehub
```

### Log Rotation
```bash
# Configure logrotate
sudo nano /etc/logrotate.d/machinehub
```

```
/var/log/machinehub/*.log {
    daily
    missingok
    rotate 52
    compress
    delaycompress
    notifempty
    create 644 ubuntu ubuntu
    postrotate
        systemctl reload machinehub
    endscript
}
```

## Support

For deployment issues:
1. Check application logs
2. Verify environment configuration
3. Test API endpoints
4. Review Nginx configuration
5. Check database connectivity

## Checklist

### Pre-deployment
- [ ] Domain configured
- [ ] SSL certificate obtained
- [ ] Environment variables set
- [ ] Database created and configured
- [ ] Dependencies installed

### Deployment
- [ ] Application built successfully
- [ ] Services started
- [ ] Nginx configured and reloaded
- [ ] SSL working correctly
- [ ] DNS propagation complete

### Post-deployment
- [ ] Health checks passing
- [ ] Monitoring configured
- [ ] Backup strategy implemented
- [ ] Security hardening applied
- [ ] Performance tested

### Maintenance
- [ ] Log rotation configured
- [ ] Update procedure documented
- [ ] Monitoring alerts set up
- [ ] Backup verification scheduled