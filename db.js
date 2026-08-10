import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.resolve(__dirname, 'pulse_rescue.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('❌ Error connecting to SQLite database:', err.message);
  } else {
    console.log('✅ Connected to SQLite database at:', dbPath);
  }
});

// Wrap DB methods in Promises for clean async/await usage
export const runQuery = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
};

export const getQuery = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

export const allQuery = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

// Initialize Tables and Seed Initial Data
export const initDB = async () => {
  try {
    // 1. Create Drivers Table
    await runQuery(`
      CREATE TABLE IF NOT EXISTS drivers (
        id TEXT PRIMARY KEY,
        driverName TEXT NOT NULL,
        phone TEXT UNIQUE NOT NULL,
        vehicleNo TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL DEFAULT '123456',
        type TEXT NOT NULL,
        typeCode TEXT NOT NULL,
        equipment TEXT NOT NULL,
        lat REAL NOT NULL,
        lng REAL NOT NULL,
        status TEXT NOT NULL DEFAULT 'AVAILABLE',
        isOnline INTEGER NOT NULL DEFAULT 1,
        rating REAL NOT NULL DEFAULT 5.0,
        totalTrips INTEGER NOT NULL DEFAULT 0,
        registeredAt TEXT NOT NULL
      )
    `);

    // 2. Create Dispatches Table
    await runQuery(`
      CREATE TABLE IF NOT EXISTS dispatches (
        dispatchId TEXT PRIMARY KEY,
        ambulanceId TEXT,
        driverId TEXT,
        userLocation TEXT NOT NULL,
        emergencyNote TEXT NOT NULL,
        contactPhone TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'DISPATCHED',
        etaMinutes INTEGER DEFAULT 3,
        dispatchedAt TEXT NOT NULL,
        acceptedAt TEXT,
        completedAt TEXT
      )
    `);

    // Seed Initial Ambulances if table is empty
    const existingCount = await getQuery('SELECT COUNT(*) as count FROM drivers');
    if (!existingCount || existingCount.count === 0) {
      console.log('🌱 Seeding initial ambulance drivers database...');
      const seedDrivers = [
        {
          id: 'amb-101',
          driverName: 'Robert Vance',
          phone: '+1 (555) 019-2831',
          vehicleNo: 'EMRG-8892',
          password: '123456',
          type: 'ALS (Advanced Life Support)',
          typeCode: 'ALS',
          equipment: JSON.stringify(['Defibrillator', 'Ventilator', 'Cardiac Monitor', 'IV Medication']),
          lat: 28.6160,
          lng: 77.2120,
          status: 'AVAILABLE',
          isOnline: 1,
          rating: 4.9,
          totalTrips: 412,
          registeredAt: new Date().toISOString()
        },
        {
          id: 'amb-102',
          driverName: 'Sarah Jenkins (Paramedic Lead)',
          phone: '+1 (555) 014-9920',
          vehicleNo: 'EMRG-3410',
          password: '123456',
          type: 'ICU Mobile Unit',
          typeCode: 'ICU',
          equipment: JSON.stringify(['Advanced Resuscitation', 'Portable ECMO', 'Infusion Pumps']),
          lat: 28.6110,
          lng: 77.2050,
          status: 'AVAILABLE',
          isOnline: 1,
          rating: 5.0,
          totalTrips: 630,
          registeredAt: new Date().toISOString()
        },
        {
          id: 'amb-103',
          driverName: 'Michael Chang',
          phone: '+1 (555) 018-7743',
          vehicleNo: 'EMRG-5104',
          password: '123456',
          type: 'BLS (Basic Life Support)',
          typeCode: 'BLS',
          equipment: JSON.stringify(['Oxygen Cylinder', 'Stretcher', 'AED', 'First Aid Kit']),
          lat: 28.6210,
          lng: 77.2190,
          status: 'AVAILABLE',
          isOnline: 1,
          rating: 4.8,
          totalTrips: 280,
          registeredAt: new Date().toISOString()
        },
        {
          id: 'amb-104',
          driverName: 'David Miller',
          phone: '+1 (555) 012-3391',
          vehicleNo: 'EMRG-9021',
          password: '123456',
          type: 'Neonatal / Pediatric ALS',
          typeCode: 'PEDIATRIC',
          equipment: JSON.stringify(['Infant Incubator', 'Pediatric Ventilator', 'Specialized Monitoring']),
          lat: 28.6050,
          lng: 77.1980,
          status: 'AVAILABLE',
          isOnline: 1,
          rating: 4.9,
          totalTrips: 345,
          registeredAt: new Date().toISOString()
        }
      ];

      for (const d of seedDrivers) {
        await runQuery(
          `INSERT INTO drivers (id, driverName, phone, vehicleNo, password, type, typeCode, equipment, lat, lng, status, isOnline, rating, totalTrips, registeredAt)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [d.id, d.driverName, d.phone, d.vehicleNo, d.password, d.type, d.typeCode, d.equipment, d.lat, d.lng, d.status, d.isOnline, d.rating, d.totalTrips, d.registeredAt]
        );
      }
      console.log('✅ Seeding complete.');
    }
  } catch (err) {
    console.error('❌ Error initializing database tables:', err.message);
  }
};

// Helper Data Access Functions
export const parseDriverRow = (row) => {
  if (!row) return null;
  let equipmentArray = [];
  try {
    equipmentArray = typeof row.equipment === 'string' ? JSON.parse(row.equipment) : row.equipment;
  } catch (e) {
    equipmentArray = ['Oxygen Cylinder', 'Defibrillator', 'Stretcher'];
  }
  return {
    ...row,
    isOnline: Boolean(row.isOnline),
    equipment: equipmentArray
  };
};

export const getAllDriversFromDB = async () => {
  const rows = await allQuery('SELECT * FROM drivers ORDER BY registeredAt DESC');
  return rows.map(parseDriverRow);
};

export const getDriverByIdFromDB = async (id) => {
  const row = await getQuery('SELECT * FROM drivers WHERE id = ?', [id]);
  return parseDriverRow(row);
};

export const findDriverByPhoneOrVehicle = async (phone, vehicleNo) => {
  const cleanPhone = (phone || '').trim().toLowerCase();
  const cleanVehicle = (vehicleNo || '').trim().toUpperCase();

  const row = await getQuery(
    `SELECT * FROM drivers WHERE LOWER(phone) = ? OR UPPER(vehicleNo) = ?`,
    [cleanPhone, cleanVehicle]
  );
  return parseDriverRow(row);
};

export const authenticateDriverDB = async (identifier, password) => {
  const cleanId = (identifier || '').trim();
  const cleanPass = (password || '').trim();

  // Search by phone or vehicleNo
  const row = await getQuery(
    `SELECT * FROM drivers WHERE LOWER(phone) = LOWER(?) OR UPPER(vehicleNo) = UPPER(?)`,
    [cleanId, cleanId]
  );

  if (!row) {
    return { success: false, message: 'Driver vehicle number or phone not found.' };
  }

  // If password provided in row, verify match
  if (row.password && cleanPass && row.password !== cleanPass) {
    return { success: false, message: 'Invalid password / security PIN.' };
  }

  // Update status to AVAILABLE & online on login
  await runQuery(
    `UPDATE drivers SET isOnline = 1, status = 'AVAILABLE' WHERE id = ?`,
    [row.id]
  );

  const updatedRow = await getQuery('SELECT * FROM drivers WHERE id = ?', [row.id]);
  return { success: true, driver: parseDriverRow(updatedRow) };
};

export const registerDriverDB = async (driverData) => {
  const cleanPhone = (driverData.phone || '').trim();
  const cleanVehicle = (driverData.vehicleNo || '').trim().toUpperCase();

  // Check existing driver
  const existing = await findDriverByPhoneOrVehicle(cleanPhone, cleanVehicle);
  if (existing) {
    if (existing.vehicleNo === cleanVehicle && existing.phone !== cleanPhone) {
      throw new Error(`Vehicle number ${cleanVehicle} is already registered under another phone.`);
    }
  }

  const id = `amb-driver-${Date.now()}`;
  const driverName = driverData.driverName || 'Emergency Driver Partner';
  const phone = cleanPhone;
  const vehicleNo = cleanVehicle;
  const password = driverData.password || driverData.pin || '123456';
  const type = driverData.type || 'ALS (Advanced Life Support)';
  const typeCode = (type || 'ALS').split(' ')[0];
  const equipment = JSON.stringify(driverData.equipment || ['Oxygen Cylinder', 'Defibrillator', 'Stretcher']);
  const lat = parseFloat(driverData.lat) || 28.6139;
  const lng = parseFloat(driverData.lng) || 77.2090;
  const status = 'AVAILABLE';
  const isOnline = 1;
  const rating = 5.0;
  const totalTrips = 0;
  const registeredAt = new Date().toISOString();

  await runQuery(
    `INSERT INTO drivers (id, driverName, phone, vehicleNo, password, type, typeCode, equipment, lat, lng, status, isOnline, rating, totalTrips, registeredAt)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [id, driverName, phone, vehicleNo, password, type, typeCode, equipment, lat, lng, status, isOnline, rating, totalTrips, registeredAt]
  );

  const newRow = await getQuery('SELECT * FROM drivers WHERE id = ?', [id]);
  return parseDriverRow(newRow);
};

export const toggleDriverOnlineDB = async (driverId, isOnline) => {
  const onlineVal = isOnline ? 1 : 0;
  const statusVal = isOnline ? 'AVAILABLE' : 'OFFLINE';

  await runQuery(
    `UPDATE drivers SET isOnline = ?, status = ? WHERE id = ?`,
    [onlineVal, statusVal, driverId]
  );

  const updated = await getQuery('SELECT * FROM drivers WHERE id = ?', [driverId]);
  return parseDriverRow(updated);
};

export const incrementDriverTripsDB = async (driverId) => {
  await runQuery(
    `UPDATE drivers SET totalTrips = totalTrips + 1 WHERE id = ?`,
    [driverId]
  );
  const updated = await getQuery('SELECT * FROM drivers WHERE id = ?', [driverId]);
  return parseDriverRow(updated);
};

// Dispatch DB methods
export const saveDispatchDB = async (dispatchData) => {
  const { dispatchId, ambulance, userLocation, emergencyNote, contactPhone, status, etaMinutes, dispatchedAt } = dispatchData;
  const locStr = JSON.stringify(userLocation || {});
  const ambId = ambulance ? ambulance.id : null;

  await runQuery(
    `INSERT INTO dispatches (dispatchId, ambulanceId, userLocation, emergencyNote, contactPhone, status, etaMinutes, dispatchedAt)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [dispatchId, ambId, locStr, emergencyNote, contactPhone, status || 'DISPATCHED', etaMinutes || 3, dispatchedAt || new Date().toISOString()]
  );
};

export const getAllDispatchesDB = async () => {
  const rows = await allQuery('SELECT * FROM dispatches ORDER BY dispatchedAt DESC');
  return rows.map(r => ({
    ...r,
    userLocation: typeof r.userLocation === 'string' ? JSON.parse(r.userLocation) : r.userLocation
  }));
};

export const updateDispatchStatusDB = async (dispatchId, driverId, status) => {
  const now = new Date().toISOString();
  if (status === 'ACCEPTED') {
    await runQuery(
      `UPDATE dispatches SET status = ?, driverId = ?, acceptedAt = ? WHERE dispatchId = ?`,
      [status, driverId, now, dispatchId]
    );
  } else if (status === 'COMPLETED') {
    await runQuery(
      `UPDATE dispatches SET status = ?, completedAt = ? WHERE dispatchId = ?`,
      [status, now, dispatchId]
    );
    if (driverId) {
      await incrementDriverTripsDB(driverId);
    }
  } else {
    await runQuery(
      `UPDATE dispatches SET status = ? WHERE dispatchId = ?`,
      [status, dispatchId]
    );
  }
};

export default db;
