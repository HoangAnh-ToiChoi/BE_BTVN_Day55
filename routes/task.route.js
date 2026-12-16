const express = require("express");
const router = express();

const taskController = require("../controllers/task.controller");
const authRequired = require("../middlewares/authRequired");

router.get("/", authRequired, taskController.getAll);

router.post("/", authRequired, taskController.create);

router.get("/:id", authRequired, taskController.getOne);

router.delete("/:id", authRequired, taskController.delTask);

router.patch("/:id", authRequired, taskController.updateTask);

module.exports = router;
