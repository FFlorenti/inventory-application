const { Router } = require("express");
const router = Router();
const categoryController = require("../controllers/categoryController");


router.get("/new", categoryController.categoryCreateGet);
router.post("/new", categoryController.categoryCreatePost);

router.get("/:id/edit", categoryController.categoryUpdateGet);
router.post("/:id/edit", categoryController.categoryUpdatePost);

router.get("/:id/delete", categoryController.categoryDeleteGet);
router.post("/:id/delete", categoryController.categoryDeletePost);

router.get("/:id", categoryController.categoryDetailGet);

module.exports = router;
