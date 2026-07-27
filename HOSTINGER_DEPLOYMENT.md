# Hostinger Deployment Guide - Cancer Aware Bharat

This guide details how to deploy the upgraded **Cancer Aware Bharat** full-stack application (React UI + Express REST API + Database) onto **Hostinger**.

---

## Deployment Methods Supported by Hostinger

Hostinger supports Node.js applications in two main hosting environments:

1. **Hostinger Shared / Cloud Hosting (hPanel Node.js Selector)** *(Recommended for standard plans)*
2. **Hostinger VPS (Virtual Private Server)** *(For full root access & custom scaling)*

---

## Method 1: Hostinger hPanel Node.js Application Manager (Shared / Cloud Hosting)

### Step 1: Create Build Locally
1. Run the build command on your local computer:
   ```bash
   npm run build
   ```
   This generates the optimized frontend bundle in the `dist/` directory.

### Step 2: Upload Files to Hostinger File Manager
1. Log in to **Hostinger hPanel** (`hpanel.hostinger.com`).
2. Go to **Websites** -> Select `cancerawarebharat.com` -> Click **File Manager**.
3. Zip your project files (excluding `node_modules`) and upload them to `public_html` or app root directory.
4. Extract the zip archive in File Manager.

### Step 3: Setup Node.js Application in hPanel
1. In hPanel dashboard, navigate to **Advanced** -> **Setup Node.js App** (or **Node.js Web App**).
2. Configure settings:
   - **Node.js Version**: Select `20.x` or `22.x` (or latest available).
   - **Application Mode**: `Production`
   - **Application Root**: `/public_html` (or your subfolder)
   - **Application URL**: `https://cancerawarebharat.com`
   - **Application Startup File**: `server/index.js`
3. Click **Create / Save**.

### Step 4: Install Dependencies & Run
1. Under your Node.js App card in hPanel, click **Run npm Install**.
2. Add Environment Variables in hPanel:
   - `PORT`: `5000` (or leave default assigned by Hostinger Passenger)
   - `JWT_SECRET`: `your_secure_secret_key_here`
3. Click **Start App** / **Restart App**.

### Step 5: Configure `.htaccess` for URL Routing
In your Hostinger `public_html/.htaccess`, add the following rewrite rules:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  
  # Delegate API requests to Node.js backend
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^api/(.*)$ http://127.0.0.1:5000/api/$1 [P,L]
  
  # Serve React SPA index.html for frontend routes
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^ index.html [L]
</IfModule>
```

---

## Method 2: Hostinger VPS Deployment (Ubuntu / Debian)

If using Hostinger VPS:

1. **SSH into your VPS**:
   ```bash
   ssh root@YOUR_HOSTINGER_VPS_IP
   ```

2. **Install Node.js & PM2**:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt-get install -y nodejs nginx
   sudo npm install -g pm2
   ```

3. **Clone / Upload Project & Build**:
   ```bash
   cd /var/www
   git clone <YOUR_GIT_REPO_URL> cancerawarebharat
   cd cancerawarebharat
   npm install
   npm run build
   ```

4. **Start Application with PM2**:
   ```bash
   pm2 start server/index.js --name "cancerawarebharat"
   pm2 save
   pm2 startup
   ```

5. **Configure Nginx Reverse Proxy**:
   Create `/etc/nginx/sites-available/cancerawarebharat`:
   ```nginx
   server {
       listen 80;
       server_name cancerawarebharat.com www.cancerawarebharat.com;

       location / {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```
   Enable site & enable Free SSL with Certbot:
   ```bash
   sudo ln -s /etc/nginx/sites-available/cancerawarebharat /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   sudo certbot --nginx -d cancerawarebharat.com -d www.cancerawarebharat.com
   ```

---

## Demo Account Credentials for Testing
- **Super Admin Panel (`/admin`)**:
  - Email: `admin@cancerawarebharat.com`
  - Password: `adminpassword123`
- **Partner Hospital Desk (`/hospital-dashboard`)**:
  - Email: `partner@tmc.gov.in` (Tata Memorial Hospital)
  - Password: `password123`
