import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import multer from 'multer';
import fs from 'fs';
import { createHmac, timingSafeEqual } from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// Create uploads directory if it doesn't exist
const uploadDir = join(__dirname, 'public', 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Serve uploaded files statically
app.use('/uploads', express.static(uploadDir));

const db = new Database(join(__dirname, 'platforms.db'));

// --- ADMIN AUTH CONFIG ---
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
const ADMIN_TOKEN_SECRET = process.env.ADMIN_TOKEN_SECRET || 'CHANGE_THIS_SECRET_KEY';

function createAdminToken(payload) {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64');
  const signature = createHmac('sha256', ADMIN_TOKEN_SECRET).update(data).digest('base64');
  return `${data}.${signature}`;
}

function verifyAdminToken(token) {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [data, signature] = parts;
  const expectedSignature = createHmac('sha256', ADMIN_TOKEN_SECRET)
    .update(data)
    .digest('base64');

  const sigBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expectedSignature);

  if (
    sigBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(sigBuffer, expectedBuffer)
  ) {
    return null;
  }

  try {
    const decoded = JSON.parse(Buffer.from(data, 'base64').toString('utf8'));
    if (decoded.exp && decoded.exp < Date.now()) {
      return null;
    }
    return decoded;
  } catch (e) {
    return null;
  }
}

// Initialize Database Schema
db.exec(`
  CREATE TABLE IF NOT EXISTS platforms (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    bonus TEXT,
    rating INTEGER DEFAULT 5,
    isNew INTEGER DEFAULT 0,
    description TEXT,
    url TEXT,
    category TEXT,
    tags TEXT,
    terms TEXT,
    logo TEXT,
    heroImage TEXT,
    seoTitle TEXT,
    seoDescription TEXT,
    seoKeywords TEXT,
    canonicalUrl TEXT,
    ogImage TEXT,
    securityScore TEXT,
    paymentSpeed TEXT,
    license TEXT,
    editorNote TEXT,
    pros TEXT,
    cons TEXT,
    slug TEXT UNIQUE,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT
  );

  CREATE TABLE IF NOT EXISTS blogs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    slug TEXT UNIQUE,
    content TEXT,
    excerpt TEXT,
    image TEXT,
    seoTitle TEXT,
    seoDescription TEXT,
    seoKeywords TEXT,
    canonicalUrl TEXT,
    ogImage TEXT,
    status TEXT DEFAULT 'published',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    slug TEXT UNIQUE,
    color TEXT DEFAULT '#6366f1',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Migration: Add new columns if they don't exist
try { db.exec("ALTER TABLE platforms ADD COLUMN logo TEXT;"); } catch (e) { }
try { db.exec("ALTER TABLE platforms ADD COLUMN heroImage TEXT;"); } catch (e) { }
try { db.exec("ALTER TABLE platforms ADD COLUMN seoTitle TEXT;"); } catch (e) { }
try { db.exec("ALTER TABLE platforms ADD COLUMN seoDescription TEXT;"); } catch (e) { }
try { db.exec("ALTER TABLE platforms ADD COLUMN securityScore TEXT;"); } catch (e) { }
try { db.exec("ALTER TABLE platforms ADD COLUMN paymentSpeed TEXT;"); } catch (e) { }
try { db.exec("ALTER TABLE platforms ADD COLUMN license TEXT;"); } catch (e) { }
try { db.exec("ALTER TABLE platforms ADD COLUMN editorNote TEXT;"); } catch (e) { }
try { db.exec("ALTER TABLE platforms ADD COLUMN pros TEXT;"); } catch (e) { }
try { db.exec("ALTER TABLE platforms ADD COLUMN cons TEXT;"); } catch (e) { }
try { db.exec("ALTER TABLE platforms ADD COLUMN seoKeywords TEXT;"); } catch (e) { }
try { db.exec("ALTER TABLE platforms ADD COLUMN canonicalUrl TEXT;"); } catch (e) { }
try { db.exec("ALTER TABLE platforms ADD COLUMN ogImage TEXT;"); } catch (e) { }
try { db.exec("ALTER TABLE platforms ADD COLUMN slug TEXT;"); } catch (e) { }

try { db.exec("ALTER TABLE blogs ADD COLUMN seoKeywords TEXT;"); } catch (e) { }
try { db.exec("ALTER TABLE blogs ADD COLUMN canonicalUrl TEXT;"); } catch (e) { }
try { db.exec("ALTER TABLE blogs ADD COLUMN ogImage TEXT;"); } catch (e) { }

// Seed Default Settings
const settingCount = db.prepare('SELECT count(*) as count FROM settings').get().count;
if (settingCount === 0) {
    const defaultSettings = [
        { key: 'siteTitle', value: 'NEXUS | Premium Casino Rehberi' },
        { key: 'metaDescription', value: '2024\'ün en güvenilir casino ve bahis platformlarını keşfedin. Güncel bonuslar ve profesyonel incelemeler.' },
        { key: 'keywords', value: 'casino, bahis, bonus, slot, canlı casino, nexus' },
        { key: 'baseUrl', value: 'http://localhost:3000' },
        { key: 'blogPageTitle', value: 'Blog | NEXUS Rehber' },
        { key: 'blogPageDescription', value: 'Casino ve bahis dünyasından son haberler, stratejiler ve güncel incelemeler.' },
        { key: 'blogPageKeywords', value: 'casino blog, bahis stratejileri, bonus rehberi' },
        { key: 'logoUrl', value: '' },
        { key: 'faviconUrl', value: '' },
        { key: 'headerLogoUrl', value: '' },
        { key: 'footerLogoUrl', value: '' }
    ];
    const insert = db.prepare('INSERT INTO settings (key, value) VALUES (?, ?)');
    defaultSettings.forEach(s => insert.run(s.key, s.value));
}

// Seed Default Categories
const categoryCount = db.prepare('SELECT count(*) as count FROM categories').get().count;
if (categoryCount === 0) {
    const defaultCategories = [
        { name: 'Hepsi', slug: 'hepsi', color: '#6366f1' },
        { name: 'Slot', slug: 'slot', color: '#8b5cf6' },
        { name: 'Canlı', slug: 'canli', color: '#ec4899' },
        { name: 'Kripto', slug: 'kripto', color: '#10b981' }
    ];
    const insertCategory = db.prepare('INSERT INTO categories (name, slug, color) VALUES (?, ?, ?)');
    defaultCategories.forEach(c => insertCategory.run(c.name, c.slug, c.color));
}

// --- MULTER CONFIGURATION ---
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = file.originalname.split('.').pop();
        cb(null, `${file.fieldname}-${uniqueSuffix}.${ext}`);
    }
});

const upload = multer({ storage: storage });

app.post('/api/upload', upload.single('file'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }
    const fileUrl = `/uploads/${req.file.filename}`;
    res.json({ url: fileUrl });
});

// --- ADMIN AUTH API ---
app.post('/api/admin/login', (req, res) => {
    const { username, password } = req.body || {};

    if (!username || !password) {
        return res.status(400).json({ error: 'Kullanıcı adı ve şifre gereklidir' });
    }

    if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
        return res.status(401).json({ error: 'Geçersiz kullanıcı adı veya şifre' });
    }

    const token = createAdminToken({
        user: username,
        role: 'administrator',
        exp: Date.now() + 30 * 60 * 1000, // 30 dakika
    });

    res.json({ token });
});

app.get('/api/admin/me', (req, res) => {
    const authHeader = req.headers.authorization || '';
    const [, token] = authHeader.split(' ');

    const decoded = verifyAdminToken(token);
    if (!decoded) {
        return res.status(401).json({ error: 'Yetkisiz' });
    }

    res.json({
        user: decoded.user,
        role: decoded.role,
    });
});

// --- PLATFORMS API ---
app.get('/api/platforms', (req, res) => {
    const platforms = db.prepare('SELECT * FROM platforms ORDER BY createdAt DESC').all();
    res.json(platforms);
});

app.get('/api/platforms/:slugOrId', (req, res) => {
    const param = req.params.slugOrId;
    let platform;

    if (isNaN(param)) {
        platform = db.prepare('SELECT * FROM platforms WHERE slug = ?').get(param);
    } else {
        platform = db.prepare('SELECT * FROM platforms WHERE id = ?').get(param);
    }

    if (platform) res.json(platform);
    else res.status(404).json({ error: 'Platform not found' });
});

app.post('/api/platforms', (req, res) => {
    const { name, bonus, rating, isNew, description, url, category, tags, terms, logo, heroImage, seoTitle, seoDescription, seoKeywords, canonicalUrl, ogImage, securityScore, paymentSpeed, license, editorNote, pros, cons, slug } = req.body;
    const info = db.prepare('INSERT INTO platforms (name, bonus, rating, isNew, description, url, category, tags, terms, logo, heroImage, seoTitle, seoDescription, seoKeywords, canonicalUrl, ogImage, securityScore, paymentSpeed, license, editorNote, pros, cons, slug) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
        .run(name, bonus, rating, isNew ? 1 : 0, description, url, category, tags, terms, logo, heroImage, seoTitle, seoDescription, seoKeywords, canonicalUrl, ogImage, securityScore, paymentSpeed, license, editorNote, pros, cons, slug);
    res.json({ id: info.lastInsertRowid });
});

app.put('/api/platforms/:id', (req, res) => {
    const { name, bonus, rating, isNew, description, url, category, tags, terms, logo, heroImage, seoTitle, seoDescription, seoKeywords, canonicalUrl, ogImage, securityScore, paymentSpeed, license, editorNote, pros, cons, slug } = req.body;
    db.prepare('UPDATE platforms SET name = ?, bonus = ?, rating = ?, isNew = ?, description = ?, url = ?, category = ?, tags = ?, terms = ?, logo = ?, heroImage = ?, seoTitle = ?, seoDescription = ?, seoKeywords = ?, canonicalUrl = ?, ogImage = ?, securityScore = ?, paymentSpeed = ?, license = ?, editorNote = ?, pros = ?, cons = ?, slug = ? WHERE id = ?')
        .run(name, bonus, rating, isNew ? 1 : 0, description, url, category, tags, terms, logo, heroImage, seoTitle, seoDescription, seoKeywords, canonicalUrl, ogImage, securityScore, paymentSpeed, license, editorNote, pros, cons, slug, req.params.id);
    res.json({ success: true });
});

app.delete('/api/platforms/:id', (req, res) => {
    db.prepare('DELETE FROM platforms WHERE id = ?').run(req.params.id);
    res.json({ success: true });
});

// --- BLOGS API ---
app.get('/api/blogs', (req, res) => {
    const blogs = db.prepare('SELECT * FROM blogs ORDER BY createdAt DESC').all();
    res.json(blogs);
});

app.get('/api/blogs/:slug', (req, res) => {
    const blog = db.prepare('SELECT * FROM blogs WHERE slug = ?').get(req.params.slug);
    if (blog) res.json(blog);
    else res.status(404).json({ error: 'Blog not found' });
});

app.post('/api/blogs', (req, res) => {
    const { title, slug, content, excerpt, image, seoTitle, seoDescription, seoKeywords, canonicalUrl, ogImage } = req.body;
    const info = db.prepare('INSERT INTO blogs (title, slug, content, excerpt, image, seoTitle, seoDescription, seoKeywords, canonicalUrl, ogImage) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
        .run(title, slug, content, excerpt, image, seoTitle, seoDescription, seoKeywords, canonicalUrl, ogImage);
    res.json({ id: info.lastInsertRowid });
});

app.put('/api/blogs/:id', (req, res) => {
    const { title, slug, content, excerpt, image, seoTitle, seoDescription, seoKeywords, canonicalUrl, ogImage } = req.body;
    db.prepare('UPDATE blogs SET title = ?, slug = ?, content = ?, excerpt = ?, image = ?, seoTitle = ?, seoDescription = ?, seoKeywords = ?, canonicalUrl = ?, ogImage = ? WHERE id = ?')
        .run(title, slug, content, excerpt, image, seoTitle, seoDescription, seoKeywords, canonicalUrl, ogImage, req.params.id);
    res.json({ success: true });
});

app.delete('/api/blogs/:id', (req, res) => {
    db.prepare('DELETE FROM blogs WHERE id = ?').run(req.params.id);
    res.json({ success: true });
});

// --- CATEGORIES API ---
app.get('/api/categories', (req, res) => {
    const categories = db.prepare('SELECT * FROM categories ORDER BY name ASC').all();
    res.json(categories);
});

app.post('/api/categories', (req, res) => {
    const { name, slug, color } = req.body;
    try {
        const info = db.prepare('INSERT INTO categories (name, slug, color) VALUES (?, ?, ?)').run(name, slug, color);
        res.json({ id: info.lastInsertRowid, name, slug, color });
    } catch (err) {
        if (err.message.includes('UNIQUE')) {
            res.status(400).json({ error: 'Kategori zaten mevcut' });
        } else {
            res.status(500).json({ error: 'Kategori eklenirken hata oluştu' });
        }
    }
});

app.put('/api/categories/:id', (req, res) => {
    const { name, slug, color } = req.body;
    const id = req.params.id;
    
    try {
        db.prepare('UPDATE categories SET name = ?, slug = ?, color = ? WHERE id = ?').run(name, slug, color, id);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: 'Kategori güncellenirken hata oluştu' });
    }
});

app.delete('/api/categories/:id', (req, res) => {
    const id = req.params.id;
    
    // Varsayılan kategorileri silmeyi engelle
    const defaultCategoryIds = [1, 2, 3, 4];
    if (defaultCategoryIds.includes(parseInt(id))) {
        return res.status(400).json({ error: 'Varsayılan kategoriler silinemez' });
    }
    
    try {
        db.prepare('DELETE FROM categories WHERE id = ?').run(id);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: 'Kategori silinirken hata oluştu' });
    }
});

// --- SETTINGS API ---
app.get('/api/settings', (req, res) => {
    const rows = db.prepare('SELECT * FROM settings').all();
    const settings = {};
    rows.forEach(r => settings[r.key] = r.value);
    res.json(settings);
});

app.post('/api/settings', (req, res) => {
    const settings = req.body;
    const upsert = db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)');
    Object.keys(settings).forEach(key => {
        upsert.run(key, settings[key]);
    });
    res.json({ success: true });
});

app.listen(port, () => {
    console.log(`Backend server running at http://localhost:${port}`);
});
