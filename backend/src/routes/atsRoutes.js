const express = require("express");
const router = express.Router();
const {
  analyzeATS,
  parseResume,
} = require("../controllers/atsController");
const multer = require("multer");

// Configure multer for file uploads
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed"), false);
    }
  },
});

// Routes
router.post("/analyze", analyzeATS);
router.post("/parse-resume", upload.single("resume"), parseResume);

module.exports = router;
