const mongoose = require("mongoose");
const express = require("express");
const router = express.Router();
const ProjectSchema = mongoose.Schema({
  projectTitle: {
    type: String,
    required: true,
    minLength: 10,
  },
  category: {
    type: String,
    required: true,
    minLength: 5,
  },
  projectDesc: {
    type: String,
    required: true,
    minLength: 10,
  },
  technos: {
    type: [
      {
        type: String,
        minLength: 1,
        maxLength: 100,
      },
    ],
  },
});
const project = mongoose.model("project", ProjectSchema);
router.get("/", async (req, res) => {
  try {
    const data = await project.find();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.post("/", async (req, res) => {
  try {
    const { projectTitle, category, projectDesc } = req.body;
    let { technos } = req.body;
    if (typeof technos == "object") {
      const newProject = await project.create({
        projectTitle,
        category,
        projectDesc,
        technos,
      });
      res
        .status(201)
        .json({ message: "Created Successfully", data: newProject });
    } else if (typeof technos == "string") {
      technos = await technos.split(",").map((b) => b.trim());
      console.log(technos);
      const newProject = await project.create({
        projectTitle,
        category,
        projectDesc,
        technos,
      });
      res
        .status(201)
        .json({ message: "Created Successfully", data: newProject });
    } else {
      res.status(400).json({
        message: "Bad Request, Check your parameters and values again",
      });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    if (mongoose.Types.ObjectId.isValid(id)) {
      const idExists = await project.exists({ _id: id });
      const { projectTitle, category, projectDesc } = req.body;
      let { technos } = req.body;
      if (idExists) {
        if (typeof technos == "object") {
          const projectUpdated = await project.findByIdAndUpdate(
            id,
            {
              $set: { projectTitle, category, projectDesc, technos },
            },
            { new: true, runValidators: true },
          );
          res.status(200).json({
            message: "Updated Successfully",
            data: projectUpdated,
          });
        } else {
          technos = technos.split(",").map((b) => b.trim());
          const projectUpdated = await project.findByIdAndUpdate(
            id,
            {
              $set: { projectTitle, category, projectDesc, technos },
            },
            { new: true, runValidators: true },
          );
          res
            .status(200)
            .json({ message: "Updated successfully", data: projectUpdated });
        }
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
      const idExists = await project.exists({ _id: id });
      if (idExists) {
        const projectDeleted = await project.findByIdAndDelete(id);
        res
          .status(200)
          .json({ message: "Deleted Successfully", data: projectDeleted });
      } else {
        res.status(400).json({ message: "Error, id doesn't even exist" });
      }
    } else {
      res.status(404).json({ message: "Error, id is not valid" });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
module.exports = router;
