const pool = require("../pool");

async function getAllCategories() {
  const { rows } = await pool.query("SELECT * FROM categories ORDER BY name ASC");
  return rows;
}

async function getCategoryById(id) {
  const { rows } = await pool.query("SELECT * FROM categories WHERE id = $1", [id]);
  return rows[0];
}

async function createCategory(name, description) {
  const { rows } = await pool.query(
    "INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING *",
    [name, description]
  );
  return rows[0];
}

async function updateCategory(id, name, description) {
  const { rows } = await pool.query(
    "UPDATE categories SET name = $1, description = $2 WHERE id = $3 RETURNING *",
    [name, description, id]
  );
  return rows[0];
}

async function deleteCategory(id) {
  await pool.query("DELETE FROM categories WHERE id = $1", [id]);
}

// Used to decide whether a category is safe to delete.
async function countItemsInCategory(id) {
  const { rows } = await pool.query(
    "SELECT COUNT(*)::int AS count FROM items WHERE category_id = $1",
    [id]
  );
  return rows[0].count;
}

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
  countItemsInCategory,
};
