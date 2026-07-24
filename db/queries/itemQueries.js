const pool = require("../pool");

async function getAllItems() {
  const { rows } = await pool.query(
    `SELECT items.*, categories.name AS category_name
     FROM items
     JOIN categories ON items.category_id = categories.id
     ORDER BY items.name ASC`
  );
  return rows;
}

async function getItemsByCategory(categoryId) {
  const { rows } = await pool.query(
    "SELECT * FROM items WHERE category_id = $1 ORDER BY name ASC",
    [categoryId]
  );
  return rows;
}

async function getItemById(id) {
  const { rows } = await pool.query(
    `SELECT items.*, categories.name AS category_name
     FROM items
     JOIN categories ON items.category_id = categories.id
     WHERE items.id = $1`,
    [id]
  );
  return rows[0];
}

async function createItem({ name, description, brand, price, stock_quantity, category_id }) {
  const { rows } = await pool.query(
    `INSERT INTO items (name, description, brand, price, stock_quantity, category_id)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [name, description, brand, price, stock_quantity, category_id]
  );
  return rows[0];
}

async function updateItem(id, { name, description, brand, price, stock_quantity, category_id }) {
  const { rows } = await pool.query(
    `UPDATE items
     SET name = $1, description = $2, brand = $3, price = $4, stock_quantity = $5, category_id = $6
     WHERE id = $7 RETURNING *`,
    [name, description, brand, price, stock_quantity, category_id, id]
  );
  return rows[0];
}

async function deleteItem(id) {
  await pool.query("DELETE FROM items WHERE id = $1", [id]);
}

module.exports = {
  getAllItems,
  getItemsByCategory,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
};
