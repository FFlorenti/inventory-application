const itemQueries = require("../db/queries/itemQueries");
const categoryQueries = require("../db/queries/categoryQueries");

// GET /items -- list every item across all categories
async function itemListGet(req, res, next) {
  try {
    const items = await itemQueries.getAllItems();
    res.render("items/list", { title: "All Items", items });
  } catch (err) {
    next(err);
  }
}

// GET /items/:id -- view a single item
async function itemDetailGet(req, res, next) {
  try {
    const item = await itemQueries.getItemById(req.params.id);
    if (!item) return res.status(404).render("not-found", { title: "Not Found" });
    res.render("items/detail", { title: item.name, item });
  } catch (err) {
    next(err);
  }
}

// GET /items/new -- empty form (optionally pre-select a category via ?category_id=)
async function itemCreateGet(req, res, next) {
  try {
    const categories = await categoryQueries.getAllCategories();
    res.render("items/form", {
      title: "New Item",
      item: {
        name: "",
        description: "",
        brand: "",
        price: "",
        stock_quantity: "",
        category_id: req.query.category_id || "",
      },
      categories,
      action: "/items/new",
      errors: [],
    });
  } catch (err) {
    next(err);
  }
}

// POST /items/new -- create item
async function itemCreatePost(req, res, next) {
  try {
    const { name, description, brand, price, stock_quantity, category_id } = req.body;
    const errors = [];

    if (!name || !name.trim()) errors.push("Item name is required.");
    if (!category_id) errors.push("Please choose a category.");
    if (price === "" || Number.isNaN(Number(price))) errors.push("Price must be a number.");
    if (stock_quantity === "" || Number.isNaN(Number(stock_quantity))) {
      errors.push("Stock quantity must be a number.");
    }

    if (errors.length) {
      const categories = await categoryQueries.getAllCategories();
      return res.status(400).render("items/form", {
        title: "New Item",
        item: req.body,
        categories,
        action: "/items/new",
        errors,
      });
    }

    await itemQueries.createItem({
      name: name.trim(),
      description,
      brand,
      price: Number(price),
      stock_quantity: Number(stock_quantity),
      category_id,
    });
    res.redirect("/");
  } catch (err) {
    next(err);
  }
}

// GET /items/:id/edit -- pre-filled form
async function itemUpdateGet(req, res, next) {
  try {
    const item = await itemQueries.getItemById(req.params.id);
    if (!item) return res.status(404).render("not-found", { title: "Not Found" });

    const categories = await categoryQueries.getAllCategories();
    res.render("items/form", {
      title: "Edit Item",
      item,
      categories,
      action: `/items/${req.params.id}/edit`,
      errors: [],
    });
  } catch (err) {
    next(err);
  }
}

// POST /items/:id/edit -- update item
async function itemUpdatePost(req, res, next) {
  try {
    const { name, description, brand, price, stock_quantity, category_id } = req.body;
    const errors = [];

    if (!name || !name.trim()) errors.push("Item name is required.");
    if (!category_id) errors.push("Please choose a category.");
    if (price === "" || Number.isNaN(Number(price))) errors.push("Price must be a number.");
    if (stock_quantity === "" || Number.isNaN(Number(stock_quantity))) {
      errors.push("Stock quantity must be a number.");
    }

    if (errors.length) {
      const categories = await categoryQueries.getAllCategories();
      return res.status(400).render("items/form", {
        title: "Edit Item",
        item: { id: req.params.id, ...req.body },
        categories,
        action: `/items/${req.params.id}/edit`,
        errors,
      });
    }

    await itemQueries.updateItem(req.params.id, {
      name: name.trim(),
      description,
      brand,
      price: Number(price),
      stock_quantity: Number(stock_quantity),
      category_id,
    });
    res.redirect(`/items/${req.params.id}`);
  } catch (err) {
    next(err);
  }
}

// GET /items/:id/delete -- confirmation page
async function itemDeleteGet(req, res, next) {
  try {
    const item = await itemQueries.getItemById(req.params.id);
    if (!item) return res.status(404).render("not-found", { title: "Not Found" });
    res.render("items/delete", { title: "Delete Item", item });
  } catch (err) {
    next(err);
  }
}

// POST /items/:id/delete -- items can always be deleted directly, no
// dependent rows point to them, so there's nothing else to check first.
async function itemDeletePost(req, res, next) {
  try {
    await itemQueries.deleteItem(req.params.id);
    res.redirect("/");
  } catch (err) {
    next(err);
  }
}

module.exports = {
  itemListGet,
  itemDetailGet,
  itemCreateGet,
  itemCreatePost,
  itemUpdateGet,
  itemUpdatePost,
  itemDeleteGet,
  itemDeletePost,
};
