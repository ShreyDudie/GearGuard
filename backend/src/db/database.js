const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

let db = null;

/**
 * Initialize SQLite database connection and create tables
 */
function initDatabase() {
  return new Promise((resolve, reject) => {
    try {
      // Create data directory if it doesn't exist
      const dataDir = path.join(__dirname, '../../data');
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
        console.log('Created data directory:', dataDir);
      }

      // Connect to SQLite database
      const dbPath = path.join(dataDir, 'app.db');
      db = new sqlite3.Database(dbPath, (err) => {
        if (err) {
          console.error('Database connection error:', err);
          reject(err);
          return;
        }
        console.log('Connected to SQLite database:', dbPath);

        // Enable foreign keys
        db.run('PRAGMA foreign_keys = ON');

        // Create users table
        createUsersTable()
          .then(() => createRequestsTable())
          .then(() => createEquipmentTable())
          .then(() => resolve(db))
          .catch(reject);
      });
    } catch (error) {
      console.error('Database initialization error:', error);
      reject(error);
    }
  });
}

/**
 * Create users table if it doesn't exist
 */
function createUsersTable() {
  return new Promise((resolve, reject) => {
    const createTableSQL = `
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `;

    db.run(createTableSQL, (err) => {
      if (err) {
        console.error('Error creating users table:', err);
        reject(err);
        return;
      }
      console.log('Users table ready');
      resolve();
    });
  });
}

/**
 * Get database instance
 */
function getDatabase() {
  if (!db) {
    throw new Error('Database not initialized. Call initDatabase() first.');
  }
  return db;
}

/**
 * Close database connection
 */
function closeDatabase() {
  return new Promise((resolve, reject) => {
    if (db) {
      db.close((err) => {
        if (err) {
          console.error('Error closing database:', err);
          reject(err);
          return;
        }
        console.log('Database connection closed');
        resolve();
      });
    } else {
      resolve();
    }
  });
}

/**
 * Helper function to run queries with promises
 */
function runQuery(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) {
        reject(err);
        return;
      }
      resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
}

/**
 * Helper function to get a single row
 */
function getOne(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(row);
    });
  });
}

/**
 * Helper function to get all rows
 */
function getAll(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(rows);
    });
  });
}

/**
 * Create requests table if it doesn't exist
 */
function createRequestsTable() {
  return new Promise((resolve, reject) => {
    const createTableSQL = `
      CREATE TABLE IF NOT EXISTS maintenance_requests (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        subject TEXT NOT NULL,
        description TEXT,
        equipment_id INTEGER,
        requester_employee_id INTEGER NOT NULL,
        assigned_team_id INTEGER,
        assigned_technician_id INTEGER,
        priority TEXT DEFAULT 'medium' CHECK(priority IN ('low', 'medium', 'high', 'critical')),
        status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'in-progress', 'resolved', 'closed')),
        due_date DATETIME,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (requester_employee_id) REFERENCES users(id),
        FOREIGN KEY (equipment_id) REFERENCES equipment(id)
      )
    `;

    db.run(createTableSQL, (err) => {
      if (err) {
        console.error('Error creating maintenance_requests table:', err);
        reject(err);
        return;
      }
      console.log('Maintenance requests table ready');
      resolve();
    });
  });
}

/**
 * Create equipment table if it doesn't exist
 */
function createEquipmentTable() {
  return new Promise((resolve, reject) => {
    const createTableSQL = `
      CREATE TABLE IF NOT EXISTS equipment (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        type TEXT DEFAULT 'other' CHECK(type IN ('machine', 'vehicle', 'computer', 'other')),
        owner_department TEXT,
        owner_employee_id INTEGER,
        location TEXT,
        serial_no TEXT UNIQUE,
        vendor TEXT,
        warranty_start DATE,
        warranty_end DATE,
        health_percent INTEGER DEFAULT 100 CHECK(health_percent >= 0 AND health_percent <= 100),
        attachments_metadata TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (owner_employee_id) REFERENCES users(id)
      )
    `;

    db.run(createTableSQL, (err) => {
      if (err) {
        console.error('Error creating equipment table:', err);
        reject(err);
        return;
      }
      console.log('Equipment table ready');
      resolve();
    });
  });
}

module.exports = {
  initDatabase,
  getDatabase,
  closeDatabase,
  runQuery,
  getOne,
  getAll
};
