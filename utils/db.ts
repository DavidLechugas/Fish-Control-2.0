import type { Reading } from '../types';

const DB_NAME = 'FishControlDB';
const DB_VERSION = 1;
const STORE_NAME = 'readings';

let db: IDBDatabase;

export const initDB = (): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    if (db) {
      return resolve(true);
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => {
      console.error('Database error:', request.error);
      reject(false);
    };

    request.onsuccess = () => {
      db = request.result;
      resolve(true);
    };

    request.onupgradeneeded = (event) => {
      const dbInstance = (event.target as IDBOpenDBRequest).result;
      if (!dbInstance.objectStoreNames.contains(STORE_NAME)) {
        dbInstance.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
      }
    };
  });
};

export const addReadingDB = (reading: Omit<Reading, 'id'>): Promise<Reading> => {
  return new Promise((resolve, reject) => {
    if (!db) {
      return reject('DB is not initialized');
    }
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    
    // IndexedDB can't store Date objects reliably across all browsers. Convert to ISO string.
    const storableReading = { ...reading, timestamp: reading.timestamp.toISOString() };

    const request = store.add(storableReading);

    request.onsuccess = () => {
      const generatedId = request.result as number;
      // Return the full reading object including the new ID and original Date object
      resolve({ ...reading, id: generatedId });
    };

    request.onerror = () => {
      console.error('Error adding reading:', request.error);
      reject(request.error);
    };
  });
};

export const getAllReadingsDB = (): Promise<Reading[]> => {
  return new Promise((resolve, reject) => {
     if (!db) {
      return reject('DB is not initialized');
    }
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.getAll();

    request.onsuccess = () => {
      // Convert ISO strings back to Date objects
      const readingsWithDates: Reading[] = request.result.map(r => ({
        ...r,
        timestamp: new Date(r.timestamp)
      }));
      resolve(readingsWithDates);
    };

    request.onerror = () => {
      console.error('Error getting all readings:', request.error);
      reject(request.error);
    };
  });
};
