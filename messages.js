const mongoose = require("mongoose");
const express = require("express");
const router = express.Router();
const messagesSchema = mongoose.Schema({
  name: {
    type: String,
    minLength: 5,
    maxlength: 75,
    required: true,
  },
  email: {
    type: String,
    match: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    required: true,
  },
  subject: {
    type: String,
    minLength: 2,
    maxLength: 100,
    required: true,
  },
  message: {
    type: String,
    minLength: 5,
    maxLength: 3000,
    required: true,
  },
  read: {
    type: Boolean,
    default: false,
  },
  isMe: {
    type: Boolean,
    default: false,
  },
});

const messages = mongoose.model("message", messagesSchema);
router.get("/", async (req, res) => {
  try {
    const data = await messages.find();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.get("/me", async (req, res) => {
  try {
    const data = await messages.findOne({ isMe: true });
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.put("/me", async (req, res) => {
  try {
    const data = req.body;
    const me = await messages.findOneAndUpdate(
      { isMe: true },
      { $set: data },
      {
        new: true,
        runValidators: true,
      },
    );
    res.status(201).json({
      message: "Updated Successfully",
      data: me,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const messageCreated = await messages.create(data);
    res
      .status(201)
      .json({ message: "Created Successfully", data: messageCreated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    if (mongoose.Types.ObjectId.isValid(id)) {
      const idExists = await messages.exists({ _id: id });
      if (idExists) {
        const messageUpdated = await messages.findById(id);
        messageUpdated.read = !messageUpdated.read;
        messageUpdated.save();
        res
          .status(200)
          .json({ message: "Updated Successfully", data: messageUpdated });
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
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    if (mongoose.Types.ObjectId.isValid(id)) {
      const idExists = await messages.exists({ _id: id });
      if (idExists) {
        const messageDeleted = await messages.findByIdAndDelete(id);
        res
          .status(200)
          .json({ message: "Deleted Successfully", data: messageDeleted });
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
