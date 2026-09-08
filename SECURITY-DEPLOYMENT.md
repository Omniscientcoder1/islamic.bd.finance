# BFLI Website - Security Deployment Guide

## 🚨 CRITICAL: Pre-Deployment Steps (DO FIRST)

### 1. MongoDB Credential Rotation
**⚠️ YOUR DATABASE IS CURRENTLY AT RISK**

The old credentials (`tahmid8017:7mmuAtEWkW9pgw5D`) were exposed in your public GitHub repository. Even after cleanup, they may exist in:
- Git history (until purged)
- GitHub caches
- Search engine caches
- Malicious actor databases

**Action Required:**
1. Login to MongoDB Atlas: https://cloud.mongodb.com/
2. Navigate to Database Access → Database Users
3. **DELETE** the user `tahmid8017` completely
4. Create a NEW user with a strong password:
   - Username: Choose a new username (not tahmid8017)
   - Password: Generate a strong 32+ character password
   - Database User Privileges: "Read and write to any database"
   - Save the credentials to a secure password manager
5. Update `.env` file with NEW connection string
6. **NEVER commit .env to git again**

### 2. Remove Credentials from Git History

Your `.env` file was committed to the repository. You must purge it from git history:

**Using BFG Repo-Cleaner (Recommended):**
```bash
# Download BFG from https://rometools.github.io/rome/ROMEReleases/BFGRC.html
java -jar bfg.jar --delete-files .env --no-blob-protection
git reflog expire --expire=now --all
git gc --prune=now --aggressive
git push --force
```

**Manual Alternative:**
```bash
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch .env" \
  --prune-empty --tag-name-filter cat -- --all
git push --force --all
```

**Verification:**
```bash
# Search for old credentials in history
git log --all -S "tahmid8017" --source --all
git log --all -S "7mmuAtEWkW9pgw5D" --source --all
# Should return no results
```

### 3. Database Security Audit

**Check for Malicious Data:**
```javascript
// Connect via MongoDB Compass or mongo shell
use contact_db

// Check all messages for suspicious content
db.messages.find().sort({createdAt: -1}).limit(100)

// Look for:
// - Script injection attempts (<script>, eval(), etc.)
// - SQL injection attempts (UNION SELECT, DROP TABLE, etc.)
// - Unusual email patterns
// - Repeated submissions from same IP (if tracked)

// Delete suspicious entries:
db.messages.deleteOne({_id: ObjectId("suspicious_id")})
```

**MongoDB Atlas Security Settings:**
1. Network Access → IP Whitelist
   - Remove "Allow access from anywhere" (0.0.0.0/0)
   - Add ONLY your VPS IP address
2. Database Access → Authentication
   - Enable only "Password" authentication
   - Disable "Certificate" if not used
3. Security → Encryption
   - Verify encryption at rest is enabled
   - Enable encryption in transit (should be default)

---

## 🔒 VPS Server Hardening

### 1. Initial Server Setup

**Update System:**
```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y fail2ban ufw nginx certbot python3-certbot-nginx
```

**Create Non-Root User:**
```bash
# Create deployment user
sudo adduser bfli
sudo usermod -aG sudo bfli

# Switch to new user
su - bfli
```

**SSH Security:**
```bash
# Generate SSH key on your local machine
ssh-keygen -t ed25519 -C "your_email@example.com"

# Copy public key to VPS
ssh-copy-id bfli@your_vps_ip

# On VPS, disable password authentication
sudo nano /etc/ssh/sshd_config
# Set these values:
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
Port 2222  # Change from default 22

sudo systemctl restart sshd
```

### 2. Firewall Configuration

```bash
# Configure UFW firewall
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow 2222/tcp  # SSH (your custom port)
sudo ufw allow 80/tcp    # HTTP
sudo ufw allow 443/tcp   # HTTPS
sudo ufw enable

# Verify rules
sudo ufw status verbose
```

### 3. Fail2Ban Protection

```bash
# Configure fail2ban for SSH
sudo nano /etc/fail2ban/jail.local
```

Add this configuration:
```ini
[DEFAULT]
bantime = 3600
findtime = 600
maxretry = 3

[sshd]
enabled = true
port = 2222
logpath = /var/log/auth.log

[nginx-limit-req]
enabled = true
filter = nginx-limit-req
port = http,https
logpath = /var/log/nginx/error.log
```

```bash
sudo systemctl enable fail2ban
sudo systemctl start fail2ban
```

### 4. Automatic Security Updates

```bash
sudo apt install unattended-upgrades
sudo dpkg-reconfigure --priority=low unattended-upgrades
```

---

## 📦 Application Deployment

### 1. Install Node.js & PM2

```bash
# Install Node.js 20.x (matches your development version)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node --version  # Should be v20.x
npm --version

# Install PM2 globally
sudo npm install -g pm2
```

### 2. Clone & Setup Application

```bash
# Clone repository (use HTTPS or SSH)
cd /home/bfli
git clone https://github.com/yourusername/bfli-website-frontend.git
cd bfli-website-frontend

# Create production .env file
nano .env
```

**Production `.env` content:**
```env
# MongoDB with NEW credentials
MONGO_URI=mongodb+srv://NEW_USERNAME:NEW_PASSWORD@bfli.3o30g.mongodb.net/contact_db

# Environment
NODE_ENV=production

# Server Port
PORT=3001

# API URL (adjust if needed)
NEXT_PUBLIC_API_URL=https://api.islamic.bd.finance/api

# Rate Limiting (optional, uncomment if needed)
# ALLOWED_ORIGINS=https://islamic.bd.finance,https://www.islamic.bd.finance
```

**Install dependencies & build:**
```bash
# Install with legacy peer deps
npm install --legacy-peer-deps

# Build production bundle
npm run build

# Test the build
npm start
# Visit http://your_vps_ip:3001 to verify it works
# Press Ctrl+C to stop
```

### 3. PM2 Process Management

**Create PM2 ecosystem file:**
```bash
nano ecosystem.config.js
```

```javascript
module.exports = {
  apps: [{
    name: 'bfli-website',
    script: 'server.js',
    instances: 2,  // Use multiple instances for load balancing
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3001
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_date_format: 'YYYY-MM-DD HH:mm Z',
    merge_logs: true,
    autorestart: true,
    max_restarts: 10,
    min_uptime: '10s',
    max_memory_restart: '500M',
  }]
};
```

**Start application with PM2:**
```bash
# Create logs directory
mkdir -p logs

# Start with PM2
pm2 start ecosystem.config.js

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
# Copy and run the command it outputs (will be something like):
# sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u bfli --hp /home/bfli

# Verify it's running
pm2 status
pm2 logs bfli-website
```

---

## 🌐 Nginx Reverse Proxy & SSL

### 1. Configure Nginx

```bash
sudo nano /etc/nginx/sites-available/bfli
```

```nginx
# Redirect HTTP to HTTPS
server {
    listen 80;
    listen [::]:80;
    server_name islamic.bd.finance www.islamic.bd.finance;
    
    location / {
        return 301 https://$server_name$request_uri;
    }
}

# HTTPS Configuration
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name islamic.bd.finance www.islamic.bd.finance;

    # SSL certificates (will be added by certbot)
    ssl_certificate /etc/letsencrypt/live/islamic.bd.finance/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/islamic.bd.finance/privkey.pem;
    
    # SSL Security Settings
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers 'ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256:ECDHE-ECDSA-AES256-GCM-SHA384:ECDHE-RSA-AES256-GCM-SHA384';
    ssl_prefer_server_ciphers off;
    ssl_session_cache shared:SSL:10m;
    ssl_session_timeout 10m;
    ssl_stapling on;
    ssl_stapling_verify on;
    
    # Security Headers (backup layer, app already sets these)
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains; preload" always;
    add_header X-Frame-Options "DENY" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    
    # Rate limiting
    limit_req_zone $binary_remote_addr zone=general:10m rate=10r/s;
    limit_req zone=general burst=20 nodelay;
    
    # Proxy to Next.js application
    location / {
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        
        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }
    
    # Special handling for API routes (stricter rate limit)
    location /api/ {
        limit_req_zone $binary_remote_addr zone=api:10m rate=5r/m;
        limit_req zone=api burst=3 nodelay;
        
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    
    # Block access to hidden files
    location ~ /\. {
        deny all;
        access_log off;
        log_not_found off;
    }
}
```

**Enable site and test:**
```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/bfli /etc/nginx/sites-enabled/

# Remove default site
sudo rm /etc/nginx/sites-enabled/default

# Test configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

### 2. Setup SSL with Let's Encrypt

```bash
# Obtain SSL certificate
sudo certbot --nginx -d islamic.bd.finance -d www.islamic.bd.finance

# Follow prompts:
# - Enter email address
# - Agree to terms
# - Choose option 2: Redirect HTTP to HTTPS

# Test automatic renewal
sudo certbot renew --dry-run
```

---

## 🔍 Monitoring & Logs

### 1. Application Logs

```bash
# View PM2 logs
pm2 logs bfli-website

# View specific log files
tail -f /home/bfli/bfli-website-frontend/logs/out.log
tail -f /home/bfli/bfli-website-frontend/logs/err.log

# Monitor application
pm2 monit
```

### 2. System Logs

```bash
# Nginx access logs
sudo tail -f /var/log/nginx/access.log

# Nginx error logs
sudo tail -f /var/log/nginx/error.log

# System authentication logs (SSH attempts)
sudo tail -f /var/log/auth.log

# Fail2ban logs
sudo tail -f /var/log/fail2ban.log
```

### 3. Security Monitoring

```bash
# Check for failed SSH attempts
sudo grep "Failed password" /var/log/auth.log | tail -20

# View fail2ban bans
sudo fail2ban-client status sshd

# Check for suspicious processes
ps aux | grep -E 'php|perl|python' | grep -v grep

# Check open ports
sudo netstat -tulpn | grep LISTEN

# Check disk usage (cryptominers use lots of disk)
df -h
du -sh /home/bfli/* | sort -hr
```

---

## 🧹 Cleanup & Verification

### 1. Remove Suspicious Files

```bash
# Find and remove PHP files (your app doesn't use PHP)
sudo find /home/bfli -type f -name "*.php" -delete

# Find recently modified files (adjust time as needed)
find /home/bfli -type f -mtime -7 -ls

# Check for hidden files/directories
find /home/bfli -name ".*" -type f -ls

# Look for common malware signatures
sudo grep -r "eval(" /home/bfli/
sudo grep -r "base64_decode" /home/bfli/
sudo grep -r "system(" /home/bfli/
sudo grep -r "passthru" /home/bfli/
```

### 2. Verify Security

**Test Security Headers:**
```bash
# Test from another machine or use online tools
curl -I https://islamic.bd.finance

# Should see headers like:
# Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
# X-Frame-Options: DENY
# X-Content-Type-Options: nosniff
# Content-Security-Policy: (CSP rules)
```

**Test Rate Limiting:**
```bash
# Test contact form - submit 6 times rapidly
# The 6th request should return 429 Too Many Requests
for i in {1..6}; do
  curl -X POST https://islamic.bd.finance/api/contact \
    -H "Content-Type: application/json" \
    -d '{"fullName":"Test","email":"test@test.com","subject":"Test","message":"Test"}'
  echo ""
done
```

**Check SSL Rating:**
- Visit: https://www.ssllabs.com/ssltest/analyze.html?d=islamic.bd.finance
- Should get A or A+ rating

**Check Security Headers:**
- Visit: https://securityheaders.com/?q=islamic.bd.finance
- Should get A or B rating

---

## 🔄 Update Process

When updating the application:

```bash
# SSH into VPS
ssh -p 2222 bfli@your_vps_ip

# Navigate to project
cd /home/bfli/bfli-website-frontend

# Pull latest changes
git pull origin main

# Install any new dependencies
npm install --legacy-peer-deps

# Rebuild
npm run build

# Restart with PM2
pm2 restart bfli-website

# Check logs for errors
pm2 logs bfli-website --lines 50
```

---

## 🚨 Incident Response

If you suspect another breach:

1. **Immediately:**
   - `pm2 stop bfli-website`
   - Rotate MongoDB credentials
   - Change SSH keys
   - Review logs for attack patterns

2. **Investigation:**
   - Check `sudo last` for login attempts
   - Review nginx logs for unusual requests
   - Check PM2 logs for errors
   - Scan for new files: `find /home/bfli -type f -mtime -1`

3. **Recovery:**
   - Delete compromised files
   - Fresh git clone
   - Rebuild from scratch
   - Verify backups are clean

---

## 📋 Security Checklist

Before going live, verify:

- [ ] MongoDB credentials rotated and old user deleted
- [ ] .env file never committed to git
- [ ] Git history purged of credentials
- [ ] MongoDB IP whitelist configured (VPS IP only)
- [ ] VPS firewall (UFW) enabled and configured
- [ ] SSH password authentication disabled
- [ ] SSH running on non-standard port
- [ ] Fail2ban configured and running
- [ ] Automatic security updates enabled
- [ ] Application running via PM2 with auto-restart
- [ ] Nginx reverse proxy configured
- [ ] SSL certificate installed and auto-renewal working
- [ ] Security headers verified (securityheaders.com)
- [ ] SSL rating A or higher (ssllabs.com)
- [ ] Rate limiting tested and working
- [ ] Contact form sanitization verified
- [ ] All suspicious files from breach removed
- [ ] Monitoring and logging configured
- [ ] Backup strategy implemented (MongoDB Atlas backups)

---

## 📞 Support Resources

- **MongoDB Atlas Support:** https://support.mongodb.com/
- **Let's Encrypt Community:** https://community.letsencrypt.org/
- **PM2 Documentation:** https://pm2.keymetrics.io/docs/
- **Next.js Security:** https://nextjs.org/docs/app/building-your-application/configuring/security

---

## 🔐 Additional Recommendations

1. **Consider a Web Application Firewall (WAF):**
   - Cloudflare (free tier available)
   - AWS WAF
   - Sucuri

2. **Implement Monitoring:**
   - UptimeRobot for uptime monitoring
   - Sentry for error tracking
   - New Relic or DataDog for performance

3. **Regular Security Audits:**
   - Run `npm audit` monthly
   - Review MongoDB Atlas security tab weekly
   - Check VPS logs for anomalies weekly
   - Update dependencies monthly

4. **Backup Strategy:**
   - MongoDB Atlas automated backups (enabled by default)
   - Weekly VPS snapshots via hosting provider
   - Keep local backup of clean codebase

---

**Last Updated:** February 17, 2026
**Version:** 1.0
