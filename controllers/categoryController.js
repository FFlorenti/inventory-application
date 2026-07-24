const categoryQueries = require("../db/queries/categoryQueries");
const itemQueries = require("../db/queries/itemQueries");

// GET / -- home page, list all categories
async function categoryListGet(req, res, next) {
  try {
    const categories = await categoryQueries.getAllCategories();
    res.render("index", { title: "Auto Parts Inventory", categories });
  } catch (err) {
    next(err);
  }
}

// GET /categories/:id -- view one category + the items inside it
async function categoryDetailGet(req, res, next) {
  try {
    const category = await categoryQueries.getCategoryById(req.params.id);
    if (!category) return res.status(404).render("not-found", { title: "Not Found" });

    const items = await itemQueries.getItemsByCategory(req.params.id);
    res.render("categories/detail", { title: category.name, category, items });
  } catch (err) {
    next(err);
  }
}

// GET /categories/new -- show empty form
function categoryCreateGet(req, res) {
  res.render("categories/form", {
    title: "New Category",
    category: { name: "", description: "" },
    action: "/categories/new",
    errors: [],
  });
}

// POST /categories/new -- create category
async function categoryCreatePost(req, res, next) {
  try {
    const { name, description } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).render("categories/form", {
        title: "New Category",
        category: { name, description },
        action: "/categories/new",
        errors: ["Category name is required."],
      });
    }

    await categoryQueries.createCategory(name.trim(), description);
    res.redirect("/");
  } catch (err) {
    next(err);
  }
}

// GET /categories/:id/edit -- show form pre-filled with existing data
async function categoryUpdateGet(req, res, next) {
  try {
    const category = await categoryQueries.getCategoryById(req.params.id);
    if (!category) return res.status(404).render("not-found", { title: "Not Found" });

    res.render("categories/form", {
      title: "Edit Category",
      category,
      action: `/categories/${req.params.id}/edit`,
      errors: [],
    });
  } catch (err) {
    next(err);
  }
}

// POST /categories/:id/edit -- update category
async function categoryUpdatePost(req, res, next) {
  try {
    const { name, description } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).render("categories/form", {
        title: "Edit Category",
        category: { id: req.params.id, name, description },
        action: `/categories/${req.params.id}/edit`,
        errors: ["Category name is required."],
      });
    }

    await categoryQueries.updateCategory(req.params.id, name.trim(), description);
    res.redirect(`/categories/${req.params.id}`);
  } catch (err) {
    next(err);
  }
}

// GET /categories/:id/delete -- confirmation page
async function categoryDeleteGet(req, res, next) {
  try {
    const category = await categoryQueries.getCategoryById(req.params.id);
    if (!category) return res.status(404).render("not-found", { title: "Not Found" });

    const itemCount = await categoryQueries.countItemsInCategory(req.params.id);
    res.render("categories/delete", { title: "Delete Category", category, itemCount, error: null });
  } catch (err) {
    next(err);
  }
}

// POST /categories/:id/delete -- actually delete
// Design decision: a category that still contains items CANNOT be deleted.
// The user must delete or reassign those items first. This avoids silently
// deleting items the user may not have meant to lose, and matches the
// ON DELETE RESTRICT constraint set on the items table itself.
async function categoryDeletePost(req, res, next) {
  try {
    const itemCount = await categoryQueries.countItemsInCategory(req.params.id);

    if (itemCount > 0) {
      const category = await categoryQueries.getCategoryById(req.params.id);
      return res.status(400).render("categories/delete", {
        title: "Delete Category",
        category,
        itemCount,
        error:
          "This category still has items in it. Delete those items first, or move them to another category.",
      });
    }

    await categoryQueries.deleteCategory(req.params.id);
    res.redirect("/");
  } catch (err) {
    next(err);
  }
}

module.exports = {
  categoryListGet,
  categoryDetailGet,
  categoryCreateGet,
  categoryCreatePost,
  categoryUpdateGet,
  categoryUpdatePost,
  categoryDeleteGet,
  categoryDeletePost,
};
