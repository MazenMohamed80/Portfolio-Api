const mongoose = require("mongoose");
const express = require("express");
const router = express.Router();
const educationSchema = mongoose.Schema({
  programTitle: {
    type: String,
    minLength: 10,
    maxLength: 100,
    required: true,
  },
  provider: {
    type: String,
    minLength: 3,
    maxLength: 150,
    required: true,
  },
  location: {
    type: String,
    minLength: 5,
    maxLength: 100,
    required: true,
  },
  duration: {
    type: String,
    minLength: 4,
    maxLength: 75,
    required: true,
  },
  isCert: {
    type: Boolean,
    required: true,
  },
});

const educations = mongoose.model("education", educationSchema);

router.get("/", async (req, res) => {
  try {
    const data = await educations.find();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const createdEdu = await educations.create(data);
    res.status(201).json({ message: "Created Successfully", data: createdEdu });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.put("/:id", async (req, res) => {
  try {
    const data = req.body;
    const id = req.params.id;
    const education = await educations.findByIdAndUpdate(
      id,
      { $set: data },
      {
        new: true,
        runValidators: true,
      },
    );
    res.status(201).json({
      message: "Updated Successfully",
      data: education,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const education = await educations.findByIdAndDelete(id);
    res.status(200).json({ message: "Deleted Successfully", data: education });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
