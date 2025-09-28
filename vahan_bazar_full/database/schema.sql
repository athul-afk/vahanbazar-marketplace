-- PostgreSQL schema for Vahan Bazar (basic)
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(200),
  email VARCHAR(200) UNIQUE,
  password_hash VARCHAR(300)
);

CREATE TABLE bikes (
  id SERIAL PRIMARY KEY,
  external_id VARCHAR(100),
  name VARCHAR(200),
  brand VARCHAR(100),
  price INTEGER,
  fuel VARCHAR(50),
  mileage VARCHAR(100),
  engine VARCHAR(100),
  image_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE used_bikes (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  name VARCHAR(200),
  brand VARCHAR(100),
  price INTEGER,
  condition VARCHAR(50),
  image_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE bookings (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  bike_id INTEGER REFERENCES bikes(id),
  scheduled_at TIMESTAMP,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW()
);
