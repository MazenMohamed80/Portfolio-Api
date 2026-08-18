const mongoose = require("mongoose");
const express = require("express");
const router = express.Router();
const upload = require("./upload");
const HeroSchema = mongoose.Schema({
  fullName: {
    type: String,
    minLength: 10,
    maxLength: 120,
    required: true,
  },
  desc: { type: String, minLength: 20, maxLength: 150, required: true },
  headLine: {
    type: String,
    minLength: 20,
    maxLength: 255,
    required: true,
  },
  summary: {
    type: String,
    minLength: 25,
    maxLength: 500,
    required: true,
  },
  location: {
    type: String,
    minLength: 7,
    maxLength: 75,
    required: true,
  },
  languages: {
    type: String,
    minLength: 10,
    maxLength: 100,
    required: true,
  },
  img: {
    type: String
  },
});
const Hero = mongoose.model("Hero", HeroSchema);
router.get("/", async (req, res) => {
  const data = await Hero.find();
  res.status(200).json(data);
});
router.put("/", upload.single("img"), async (req, res) => {
  try {
    const updateData = {};

    const allowedFields = ["fullName", "headLine", "summary", "location", "languages", "desc"];
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    if (req.file) {
      updateData.img = "/files/" + req.file.filename;
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ message: "No fields provided to update." });
    }

    const myHero = await Hero.updateOne(
      {},
      { $set: updateData },
      { runValidators: true }
    );

    res.status(200).json({ message: "Updated successfully", result: myHero });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
