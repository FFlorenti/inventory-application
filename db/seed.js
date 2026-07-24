require("dotenv").config();
const { Client } = require("pg");

const SQL = `
DROP TABLE IF EXISTS items;
DROP TABLE IF EXISTS categories;

CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT
);

CREATE TABLE items (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  description TEXT,
  brand VARCHAR(100),
  price NUMERIC(10, 2) NOT NULL DEFAULT 0,
  stock_quantity INTEGER NOT NULL DEFAULT 0,
  category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE RESTRICT
);

INSERT INTO categories (name, description) VALUES
  ('Brakes', 'Brake pads, rotors, calipers and related components'),
  ('Engine Parts', 'Belts, gaskets, spark plugs and internal engine components'),
  ('Filters', 'Oil, air, fuel and cabin filters'),
  ('Suspension', 'Shocks, struts, springs and control arms'),
  ('Electrical', 'Batteries, alternators, starters and wiring');

INSERT INTO items (name, description, brand, price, stock_quantity, category_id) VALUES
  ('Ceramic Brake Pads (Front Set)', 'Low-dust ceramic pads for daily driving', 'Bosch', 44.99, 32, 1),
  ('Drilled Brake Rotor', '12-inch drilled and slotted rotor for improved cooling', 'ACDelco', 62.50, 18, 1),
  ('Brake Caliper - Left Front', 'OEM replacement caliper', 'Raybestos', 89.00, 6, 1),
  ('Timing Belt Kit', 'Includes belt, tensioner and idler pulleys', 'Gates', 75.20, 14, 2),
  ('Spark Plug Set (4-pack)', 'Iridium spark plugs for improved combustion', 'NGK', 28.99, 50, 2),
  ('Valve Cover Gasket', 'Prevents oil leaks from the valve cover', 'Fel-Pro', 19.75, 22, 2),
  ('Engine Oil Filter', 'Fits most 4-cylinder engines', 'Mobil 1', 8.49, 120, 3),
  ('Cabin Air Filter', 'Activated carbon filter for cleaner cabin air', 'K&N', 21.99, 40, 3),
  ('Fuel Filter', 'In-line fuel filter, direct fit', 'WIX', 15.30, 27, 3),
  ('Front Strut Assembly', 'Complete strut assembly with spring', 'Monroe', 138.00, 10, 4),
  ('Rear Shock Absorber', 'Gas-charged shock for a smoother ride', 'KYB', 54.60, 16, 4),
  ('Control Arm - Lower Left', 'Includes ball joint', 'Moog', 71.40, 9, 4),
  ('Car Battery 12V 60Ah', 'Maintenance-free lead-acid battery', 'Optima', 149.99, 12, 5),
  ('Alternator', '90-amp replacement alternator', 'Denso', 118.75, 8, 5),
  ('Starter Motor', 'Direct-fit starter motor', 'Bosch', 96.20, 11, 5);
`;

async function seed() {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  try {
    await client.connect();
    console.log("Connected to database. Seeding data...");
    await client.query(SQL);
    console.log("Done! Categories and items have been created.");
  } catch (err) {
    console.error("Error seeding database:", err.message);
  } finally {
    await client.end();
  }
}

seed();
