const mongoose = require("mongoose");
const express = require("express");
const router = express.Router();
const workSchema = mongoose.Schema({
  jobTitle: {
    type: String,
    minLength: 5,
    maxLength: 150,
    required: true,
  },
  company: {
    type: String,
    minLength: 3,
    maxLength: 100,
    required: true,
  },
  employmentType: {
    type: String,
    minLength: 3,
    maxLength: 100,
    required: true,
    enum: ["Contract", "Full Time", "Part Time", "Voulnteering", "Freelancing"],
  },
  dateRange: {
    type: String,
    required: true,
    default: "Not Mentioned",
  },
  bulletPoints: {
    type: String,
    minLength: 3,
    required: true,
  },
});

const work = mongoose.model("Work", workSchema);

router.get("/", async (req, res) => {
  try {
    const data = await work.find();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const workExperience = await work.create(data);
    res
      .status(201)
      .json({ message: "Created Successfully", data: workExperience });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    if (mongoose.Types.ObjectId.isValid(id)) {
      const idExists = await work.exists({ _id: id });
      const data = req.body;
      if (idExists) {
        const workUpdated = await work.findByIdAndUpdate(
          id,
          {
            $set: data,
          },
          { new: true, runValidators: true },
        );
        res.status(200).json({
          message: "Updated Successfully",
          data: workUpdated,
        });
      } else {
        res.status(404).json({ message: "Error, id not Found" });
      }
    } else {
      res.status(400).json({ message: "Error, id is not valid" });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    if (mongoose.Types.ObjectId.isValid(id)) {
      const idExists = await work.exists({ _id: id });
      if (idExists) {
        const workDeleted = await work.findByIdAndDelete(id);
        res
          .status(200)
          .json({ message: "Deleted Successfully", data: workDeleted });
      } else {
        res.status(404).json({ message: "Error, id not found" });
      }
    } else {
      res.status(400).json({ message: "Error, id is not valid" });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
module.exports = router;
