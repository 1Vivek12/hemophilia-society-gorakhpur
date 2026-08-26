import { NGOData, HomePageContent, ActivityPost, Doctor, GalleryItem, AboutContent, ContactInfo, DonationDetails, ContactInquiry, DonationPledge } from '../types';
import { initialNGOData } from '../data/initialData';

const STORAGE_KEY = 'hemophilia_society_gkp_data_v1';

export const getLocalData = (): NGOData => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Error reading localStorage data', e);
  }
  return initialNGOData;
};

export const saveLocalData = (data: NGOData): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Error writing to localStorage', e);
  }
};

export const api = {
  async getData(): Promise<NGOData> {
    try {
      const res = await fetch('/api/data');
      if (res.ok) {
        const data = await res.json();
        saveLocalData(data);
        return data;
      }
    } catch {
      // fallback to local cache
    }
    return getLocalData();
  },

  async updateHome(home: HomePageContent): Promise<NGOData> {
    try {
      const res = await fetch('/api/home', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(home),
      });
      if (res.ok) {
        const data = await res.json();
        saveLocalData(data);
        return data;
      }
    } catch {
      // fallback
    }
    const current = getLocalData();
    current.home = home;
    saveLocalData(current);
    return current;
  },

  async addActivity(activity: Omit<ActivityPost, 'id'>): Promise<NGOData> {
    const newPost: ActivityPost = {
      ...activity,
      id: 'act-' + Date.now(),
    };
    try {
      const res = await fetch('/api/activities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPost),
      });
      if (res.ok) {
        const data = await res.json();
        saveLocalData(data);
        return data;
      }
    } catch {}
    const current = getLocalData();
    current.activities = [newPost, ...current.activities];
    saveLocalData(current);
    return current;
  },

  async updateActivity(id: string, activity: Partial<ActivityPost>): Promise<NGOData> {
    try {
      const res = await fetch(`/api/activities/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(activity),
      });
      if (res.ok) {
        const data = await res.json();
        saveLocalData(data);
        return data;
      }
    } catch {}
    const current = getLocalData();
    current.activities = current.activities.map((a) => (a.id === id ? { ...a, ...activity } : a));
    saveLocalData(current);
    return current;
  },

  async deleteActivity(id: string): Promise<NGOData> {
    try {
      const res = await fetch(`/api/activities/${id}`, { method: 'DELETE' });
      if (res.ok) {
        const data = await res.json();
        saveLocalData(data);
        return data;
      }
    } catch {}
    const current = getLocalData();
    current.activities = current.activities.filter((a) => a.id !== id);
    saveLocalData(current);
    return current;
  },

  async addDoctor(doctor: Omit<Doctor, 'id'>): Promise<NGOData> {
    const newDoc: Doctor = {
      ...doctor,
      id: 'doc-' + Date.now(),
    };
    try {
      const res = await fetch('/api/doctors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newDoc),
      });
      if (res.ok) {
        const data = await res.json();
        saveLocalData(data);
        return data;
      }
    } catch {}
    const current = getLocalData();
    current.doctors = [...current.doctors, newDoc].sort((a, b) => a.priority - b.priority);
    saveLocalData(current);
    return current;
  },

  async updateDoctor(id: string, doctor: Partial<Doctor>): Promise<NGOData> {
    try {
      const res = await fetch(`/api/doctors/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(doctor),
      });
      if (res.ok) {
        const data = await res.json();
        saveLocalData(data);
        return data;
      }
    } catch {}
    const current = getLocalData();
    current.doctors = current.doctors
      .map((d) => (d.id === id ? { ...d, ...doctor } : d))
      .sort((a, b) => a.priority - b.priority);
    saveLocalData(current);
    return current;
  },

  async deleteDoctor(id: string): Promise<NGOData> {
    try {
      const res = await fetch(`/api/doctors/${id}`, { method: 'DELETE' });
      if (res.ok) {
        const data = await res.json();
        saveLocalData(data);
        return data;
      }
    } catch {}
    const current = getLocalData();
    current.doctors = current.doctors.filter((d) => d.id !== id);
    saveLocalData(current);
    return current;
  },

  async reorderDoctors(orderedIds: string[]): Promise<NGOData> {
    try {
      const res = await fetch('/api/doctors/reorder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderedIds }),
      });
      if (res.ok) {
        const data = await res.json();
        saveLocalData(data);
        return data;
      }
    } catch {}
    const current = getLocalData();
    const map = new Map(current.doctors.map((d) => [d.id, d]));
    const updated: Doctor[] = [];
    orderedIds.forEach((id, index) => {
      const doc = map.get(id);
      if (doc) {
        updated.push({ ...doc, priority: index + 1 });
      }
    });
    // Add any missing
    current.doctors.forEach((d) => {
      if (!orderedIds.includes(d.id)) {
        updated.push({ ...d, priority: updated.length + 1 });
      }
    });
    current.doctors = updated;
    saveLocalData(current);
    return current;
  },

  async addGalleryItem(item: Omit<GalleryItem, 'id'>): Promise<NGOData> {
    const newItem: GalleryItem = {
      ...item,
      id: 'gal-' + Date.now(),
    };
    try {
      const res = await fetch('/api/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newItem),
      });
      if (res.ok) {
        const data = await res.json();
        saveLocalData(data);
        return data;
      }
    } catch {}
    const current = getLocalData();
    current.gallery = [newItem, ...current.gallery];
    saveLocalData(current);
    return current;
  },

  async deleteGalleryItem(id: string): Promise<NGOData> {
    try {
      const res = await fetch(`/api/gallery/${id}`, { method: 'DELETE' });
      if (res.ok) {
        const data = await res.json();
        saveLocalData(data);
        return data;
      }
    } catch {}
    const current = getLocalData();
    current.gallery = current.gallery.filter((g) => g.id !== id);
    saveLocalData(current);
    return current;
  },

  async updateAbout(about: AboutContent): Promise<NGOData> {
    try {
      const res = await fetch('/api/about', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(about),
      });
      if (res.ok) {
        const data = await res.json();
        saveLocalData(data);
        return data;
      }
    } catch {}
    const current = getLocalData();
    current.about = about;
    saveLocalData(current);
    return current;
  },

  async updateContact(contact: ContactInfo): Promise<NGOData> {
    try {
      const res = await fetch('/api/contact', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contact),
      });
      if (res.ok) {
        const data = await res.json();
        saveLocalData(data);
        return data;
      }
    } catch {}
    const current = getLocalData();
    current.contact = contact;
    saveLocalData(current);
    return current;
  },

  async updateDonation(donation: DonationDetails): Promise<NGOData> {
    try {
      const res = await fetch('/api/donation-config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(donation),
      });
      if (res.ok) {
        const data = await res.json();
        saveLocalData(data);
        return data;
      }
    } catch {}
    const current = getLocalData();
    current.donation = donation;
    saveLocalData(current);
    return current;
  },

  async submitInquiry(inquiry: Omit<ContactInquiry, 'id' | 'createdAt' | 'status'>): Promise<{ success: boolean; data: NGOData }> {
    const newInq: ContactInquiry = {
      ...inquiry,
      id: 'inq-' + Date.now(),
      createdAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      status: 'new',
    };
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newInq),
      });
      if (res.ok) {
        const data = await res.json();
        saveLocalData(data);
        return { success: true, data };
      }
    } catch {}
    const current = getLocalData();
    current.inquiries = [newInq, ...(current.inquiries || [])];
    saveLocalData(current);
    return { success: true, data: current };
  },

  async submitPledge(pledge: Omit<DonationPledge, 'id' | 'date' | 'status'>): Promise<{ success: boolean; data: NGOData }> {
    const newPlg: DonationPledge = {
      ...pledge,
      id: 'plg-' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      status: 'pending_verification',
    };
    try {
      const res = await fetch('/api/pledges', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPlg),
      });
      if (res.ok) {
        const data = await res.json();
        saveLocalData(data);
        return { success: true, data };
      }
    } catch {}
    const current = getLocalData();
    current.pledges = [newPlg, ...(current.pledges || [])];
    saveLocalData(current);
    return { success: true, data: current };
  },

  async resetData(): Promise<NGOData> {
    try {
      const res = await fetch('/api/reset-data', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        saveLocalData(data);
        return data;
      }
    } catch {}
    saveLocalData(initialNGOData);
    return initialNGOData;
  }
};
