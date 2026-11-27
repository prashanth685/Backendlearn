const express = require("express");
const tasks = require("../models/tasks");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const todo = await tasks.create(req.body);
    res.status(201).json({
      message: "created",
      todo,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

//get

router.get("/", async (req, res) => {
  try {
    const todo = await tasks.find();
    res.status(200).json({
      message: todo,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

//perticular id
// GET TODO BY ID
router.get("/:id", async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.status(200).json(todo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE TODO
router.put("/:id", async (req, res) => {
  try {
    const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.status(200).json(todo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE TODO
router.delete("/:id", async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.status(200).json({ message: "Todo deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
