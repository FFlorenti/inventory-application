require("dotenv").config();
const express = require("express");
const path = require("path");
const app = express();

const categoryController = require("./controllers/categoryController");
const categoryRouter = require("./routes/categoryRouter");
const itemRouter = require("./routes/itemRouter");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

// Home page = list of categories
app.get("/", categoryController.categoryListGet);

app.use("/categories", categoryRouter);
app.use("/items", itemRouter);

// Basic error handler so a DB error shows a readable page instead of crashing
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render("not-found", {
    title: "Something went wrong",
    message: "An unexpected error occurred. Check the server logs for details.",
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Inventory app listening on port ${PORT}!`);
});
