const express = require("express");
const multer = require("multer");

const authMiddleware = require("../middlewares/authMiddleware");
const {
  postingItemController,
  sendAllUserItemsController,
} = require("../controllers/sellerController");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage: storage });
const router = express.Router();

router.post(
  "/postingitem",
  upload.single("photo"),
  authMiddleware,
  postingItemController
);

router.get("/getallitems", authMiddleware, sendAllUserItemsController);

module.exports = router;
