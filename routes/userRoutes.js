const express = require("express");
const router = express.Router();
const User = require("../models/User");


//  Insert One
router.post("/insertOne", async (req, res) => {
  try {
    const user = new User(req.body);
    const result = await user.save();
    res.json(result);
  } catch (err) {
    res.status(500).json(err);
  }
});


//  Insert Many
router.post("/insertMany", async (req, res) => {
  try {
    const result = await User.insertMany(req.body);
    res.json(result);
  } catch (err) {
    res.status(500).json(err);
  }
});


//  Update One
router.put("/updateOne", async (req, res) => {
  try {
    const { filter, update } = req.body;
    const result = await User.updateOne(filter, update);
    res.json(result);
  } catch (err) {
    res.status(500).json(err);
  }
});


//  Update Many
router.put("/updateMany", async (req, res) => {
  try {
    const { filter, update } = req.body;
    const result = await User.updateMany(filter, update);
    res.json(result);
  } catch (err) {
    res.status(500).json(err);
  }
});

// delete one
router.delete("/deleteOne", async (req, res) => {
  try {
    const { filter } = req.body;
    const result = await User.deleteOne(filter);
    res.json(result);
  } catch (err) {
    res.status(500).json(err);
  }
});

// delete many
router.delete("/deleteMany", async (req, res) => {
  try {
    const { filter } = req.body;
    const result = await User.deleteMany(filter);
    res.json(result);
  } catch (err) {
    res.status(500).json(err);
  }
});

//sort
router.get("/sort", async (req, res) => {
  try {
    const { field, order } = req.query;

    const sortOrder = order === "desc" ? -1 : 1;

    const result = await User.find().sort({ [field]: sortOrder });

    res.json(result);
  } catch (err) {
    res.status(500).json(err);
  }
});

//limit
router.get("/limit", async (req, res) => {
  try {
    const { limit } = req.query;

    const result = await User.find().limit(parseInt(limit));

    res.json(result);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;