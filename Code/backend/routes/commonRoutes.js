const express = require("express");
const {
  registerController,
  loginController,
  sendAllItemsController,
  sendItemDetailsController,
} = require("../controllers/commonController");

const router = express.Router();

router.post("/register", registerController);

router.post("/login", loginController);

router.get("/getallitems", sendAllItemsController);

router.get("/fetchitemdetails/:itemId", sendItemDetailsController)

module.exports = router;
