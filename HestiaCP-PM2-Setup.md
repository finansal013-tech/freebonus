## HestiaCP VPS Setup with PM2 and Nginx Templates

### 1. Prepare the VPS (SSH)

Assumptions:
- HestiaCP is already installed on the VPS (Ubuntu/Debian).
- You have created a Hestia user (e.g. `user`) and a domain (e.g. `example.com`).

Connect via SSH:

```bash
ssh root@your-vps-ip
```

Install Node.js (example: Node 22) and PM2:

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt install -y nodejs
npm install -g pm2
```

Check versions:

```bash
node -v
pm2 -v
```

---

### 2. Deploy the App Under the Hestia User

Assume Hestia user is `user` and domain is `example.com`.

```bash
su - user
cd ~/web/example.com

mkdir app
cd app

# Copy or clone your project here
# git clone YOUR_REPO_URL .
npm install
```

If you use SQLite locally, copy your `platforms.db` to the server:

```bash
# From your local machine
scp platforms.db user@your-vps-ip:/home/user/web/example.com/app/platforms.db
```

Build the frontend (Vite, React, etc.):

```bash
npm run build
rm -rf ~/web/example.com/public_html/*
cp -r dist/* ~/web/example.com/public_html/
```

Result:
- `public_html` serves the built frontend (static files).
- `app/server.js` is the Node/Express backend (e.g. listening on port `3001`).

---

### 3. Start the Backend with PM2

Still as `user`:

```bash
cd ~/web/example.com/app
pm2 start server.js --name bonus-backend
pm2 save
pm2 startup systemd
```

Follow the instruction PM2 prints (a `sudo` command) once to enable auto-start on boot.

Check status and logs:

```bash
pm2 status
pm2 logs bonus-backend
```

Now your Node API should be available at `http://127.0.0.1:3001`.

---

### 4. Create HestiaCP Nginx Templates (`tpl` and `stpl`)

Switch back to `root`:

```bash
exit  # if you are still su'ed as user
cd /usr/local/hestia/data/templates/web/nginx

cp default.tpl node_api_static.tpl
cp default.stpl node_api_static.stpl
```

These two files will define how Nginx proxies to your Node app.

---

#### 4.1 HTTP Template: `node_api_static.tpl`

This template:
- Serves the frontend from `public_html`.
- Proxies `/api` requests to the Node/PM2 backend on port `3001`.

```nginx
server {
    listen      %ip%:%web_port%;
    server_name %domain_idn% %alias_idn%;
    root        %docroot%;
    index       index.html;

    # Static frontend (Vite build)
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Backend API via PM2 (Node on 3001)
    location /api/ {
        proxy_pass         http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header   Upgrade $http_upgrade;
        proxy_set_header   Connection "upgrade";
        proxy_set_header   Host $host;
        proxy_set_header   X-Real-IP $remote_addr;
        proxy_set_header   X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header   X-Forwarded-Proto $scheme;
    }

    include %home%/%user%/conf/web/%domain%/nginx.forcessl.conf*;
    include %home%/%user%/conf/web/%domain%/nginx.hsts.conf*;
}
```

> If you want *all* traffic (not only `/api`) to be handled by Node, replace the `location /` block with a `proxy_pass` similar to `/api/`.

---

#### 4.2 HTTPS Template: `node_api_static.stpl`

Same idea, but for SSL (HTTPS):

```nginx
server {
    listen      %ip%:%web_ssl_port% ssl;
    server_name %domain_idn% %alias_idn%;
    root        %sdocroot%;
    index       index.html;

    ssl_certificate     %ssl_pem%;
    ssl_certificate_key %ssl_key%;
    ssl_stapling        on;
    ssl_stapling_verify on;
    include             %home%/%user%/conf/web/%domain%/nginx.hsts.conf*;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass         http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header   Upgrade $http_upgrade;
        proxy_set_header   Connection "upgrade";
        proxy_set_header   Host $host;
        proxy_set_header   X-Real-IP $remote_addr;
        proxy_set_header   X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header   X-Forwarded-Proto $scheme;
    }
}
```

---

### 5. Apply the Templates in HestiaCP

1. Log in to HestiaCP.
2. Go to **Web** → click **Edit** on your domain.
3. For **Web Template (Nginx)**, choose `node_api_static`.
4. For **Proxy Template (Nginx SSL)**, also choose `node_api_static`.
5. Save changes.

Hestia will rebuild the Nginx configuration and reload it.

---

### 6. Test the Setup

- **Frontend**:  
  Open `https://your-domain.com` – you should see the built frontend served from `public_html`.

- **API**:  
  Your frontend should call endpoints like `https://your-domain.com/api/...`, which Nginx will proxy to `http://127.0.0.1:3001`.

If something goes wrong, check:

```bash
su - user
pm2 logs bonus-backend

tail -n 100 /var/log/nginx/error.log
```

This gives you:
- PM2-managed Node backend.
- HestiaCP-managed Nginx with custom `tpl`/`stpl` templates.
- Static frontend from `public_html`, with `/api` proxied to the Node API.

