const { Router } = require("express");
const router = Router();
const itemController = require("../controllers/itemController");

router.get("/", itemController.itemListGet);

router.get("/new", itemController.itemCreateGet);
router.post("/new", itemController.itemCreatePost);

router.get("/:id/edit", itemController.itemUpdateGet);
router.post("/:id/edit", itemController.itemUpdatePost);

router.get("/:id/delete", itemController.itemDeleteGet);
router.post("/:id/delete", itemController.itemDeletePost);

router.get("/:id", itemController.itemDetailGet);

module.exports = router;
