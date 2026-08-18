const mongoose = require("mongoose");
const express = require("express");
const router = express.Router();
const upload = require('./upload')
const skillSchema = mongoose.Schema({
  category: {
    type: String,
    minLength: 5,
    maxLength: 50,
    required: true,
  },
  badges: {
    type: [
      {
        type: String,
        minLength: 5,
        maxLength: 75,
      },
    ],
  },
  isTech: {
    type: Boolean,
    required: true,
  },
});
const Skills = mongoose.model("Skills", skillSchema);
router.get("/", async (req, res) => {
  const data = await Skills.find();
  res.status(200).json(data);
});
router.post("/", upload.none(),async (req, res) => {
  try {
    console.log(req.body);
    const { category, isTech, badges } = req.body;
    const skill = await Skills.create({ category, isTech, badges });
    res.status(201).json({
      message: "Created Successfully",
      data: skill,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.post("/:id/badges", async (req, res) => {
  try {
    const { badge } = req.body;
    const id = req.params.id;
    const skill = await Skills.findByIdAndUpdate(
      id,
      { $addToSet: { badges: badge } },
      { new: true, runValidators: true },
    );
    res.status(201).json({
      message: "Added Successfully",
      data: skill,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.put("/:id", async (req, res) => {
  try {
    const data = req.body;
    const id = req.params.id;
    const skill = await Skills.findByIdAndUpdate(
      id,
      { $set: data },
      {
        new: true,
        runValidators: true,
      },
    );
    res.status(201).json({
      message: "Updated Successfully",
      data: skill,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const skill = await Skills.findByIdAndDelete(id);
    res.status(200).json({ message: "Deleted Successfully", skill: skill });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.delete("/:id/badges", async (req, res) => {
  try {
    const id = req.params.id;
    const { badge } = req.body;
    const skill = await Skills.findByIdAndUpdate(
      id,
      {
        $pull: { badges: badge },
      },
      {
        new: true,
        runValidtors: true,
      },
    );
    res.status(200).json({ message: "Deleted Successfully", skill });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
module.exports = router;
