import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { initialNGOData } from './src/data/initialData';
import { NGOData } from './src/types';

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'ngo_data.json');

function initData(): NGOData {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(raw);
    } else {
      fs.writeFileSync(DATA_FILE, JSON.stringify(initialNGOData, null, 2), 'utf-8');
      return initialNGOData;
    }
  } catch (err) {
    console.error('Error initializing data file:', err);
    return initialNGOData;
  }
}

let db: NGOData = initData();

function persistData(): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving data file:', err);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '25mb' }));
  app.use(express.urlencoded({ extended: true, limit: '25mb' }));

  // API Endpoints
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({ status: 'ok', chapter: 'Hemophilia Society Gorakhpur' });
  });

  app.get('/api/data', (req: Request, res: Response) => {
    res.json(db);
  });

  app.put('/api/home', (req: Request, res: Response) => {
    db.home = { ...db.home, ...req.body };
    persistData();
    res.json(db);
  });

  // Activities CRUD
  app.post('/api/activities', (req: Request, res: Response) => {
    const newActivity = {
      ...req.body,
      id: req.body.id || `act-${Date.now()}`,
    };
    db.activities = [newActivity, ...db.activities];
    persistData();
    res.json(db);
  });

  app.put('/api/activities/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    db.activities = db.activities.map((a) => (a.id === id ? { ...a, ...req.body } : a));
    persistData();
    res.json(db);
  });

  app.delete('/api/activities/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    db.activities = db.activities.filter((a) => a.id !== id);
    persistData();
    res.json(db);
  });

  // Doctors CRUD & Re-ordering
  app.post('/api/doctors', (req: Request, res: Response) => {
    const newDoc = {
      ...req.body,
      id: req.body.id || `doc-${Date.now()}`,
      priority: Number(req.body.priority) || db.doctors.length + 1,
    };
    db.doctors = [...db.doctors, newDoc].sort((a, b) => a.priority - b.priority);
    persistData();
    res.json(db);
  });

  app.put('/api/doctors/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    db.doctors = db.doctors
      .map((d) => (d.id === id ? { ...d, ...req.body } : d))
      .sort((a, b) => a.priority - b.priority);
    persistData();
    res.json(db);
  });

  app.delete('/api/doctors/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    db.doctors = db.doctors.filter((d) => d.id !== id);
    persistData();
    res.json(db);
  });

  app.post('/api/doctors/reorder', (req: Request, res: Response) => {
    const { orderedIds } = req.body;
    if (Array.isArray(orderedIds)) {
      const map = new Map(db.doctors.map((d) => [d.id, d]));
      const updated: typeof db.doctors = [];
      orderedIds.forEach((id: string, idx: number) => {
        const doc = map.get(id);
        if (doc) {
          updated.push({ ...doc, priority: idx + 1 });
        }
      });
      db.doctors.forEach((d) => {
        if (!orderedIds.includes(d.id)) {
          updated.push({ ...d, priority: updated.length + 1 });
        }
      });
      db.doctors = updated;
      persistData();
    }
    res.json(db);
  });

  // Gallery CRUD
  app.post('/api/gallery', (req: Request, res: Response) => {
    const newItem = {
      ...req.body,
      id: req.body.id || `gal-${Date.now()}`,
    };
    db.gallery = [newItem, ...db.gallery];
    persistData();
    res.json(db);
  });

  app.delete('/api/gallery/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    db.gallery = db.gallery.filter((g) => g.id !== id);
    persistData();
    res.json(db);
  });

  // About & Contact & Donation config
  app.put('/api/about', (req: Request, res: Response) => {
    db.about = { ...db.about, ...req.body };
    persistData();
    res.json(db);
  });

  app.put('/api/contact', (req: Request, res: Response) => {
    db.contact = { ...db.contact, ...req.body };
    persistData();
    res.json(db);
  });

  app.put('/api/donation-config', (req: Request, res: Response) => {
    db.donation = { ...db.donation, ...req.body };
    persistData();
    res.json(db);
  });

  // Inquiries
  app.post('/api/inquiries', (req: Request, res: Response) => {
    const inq = {
      ...req.body,
      id: `inq-${Date.now()}`,
      createdAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      status: 'new',
    };
    db.inquiries = [inq, ...(db.inquiries || [])];
    persistData();
    res.json(db);
  });

  app.put('/api/inquiries/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    db.inquiries = (db.inquiries || []).map((i) => (i.id === id ? { ...i, ...req.body } : i));
    persistData();
    res.json(db);
  });

  // Donation Pledges
  app.post('/api/pledges', (req: Request, res: Response) => {
    const pledge = {
      ...req.body,
      id: `plg-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      status: 'pending_verification',
    };
    db.pledges = [pledge, ...(db.pledges || [])];
    persistData();
    res.json(db);
  });

  app.post('/api/reset-data', (req: Request, res: Response) => {
    db = JSON.parse(JSON.stringify(initialNGOData));
    persistData();
    res.json(db);
  });

  // Image Upload endpoint (supports base64 image data payload)
  app.post('/api/upload-image', (req: Request, res: Response) => {
    const { imageBase64, filename } = req.body;
    if (!imageBase64) {
      return res.status(400).json({ error: 'Image base64 data required' });
    }
    // Return the base64 or stored URL
    res.json({ url: imageBase64, filename: filename || 'uploaded-image.jpg' });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Hemophilia Society Gorakhpur Server running on port ${PORT}`);
  });
}

startServer();
