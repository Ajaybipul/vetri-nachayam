const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const userSchema = require("../schemas/userModel");
const itemSchema = require("../schemas/itemModel");

///////////for register
const registerController = async (req, res) => {
  try {
    const existingUser = await userSchema.findOne({ email: req.body.email });
    if (existingUser)
      return res.status(400).json({
        success: false,
        message: "Email already in use",
      });
    // Hash password with salt
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(req.body.password, salt);
    const user = new userSchema({
      ...req.body,
      password: hashedPassword,
    });

    await user.save();

    return res.status(201).json({
      success: true,
      message: "User has been created! Now you should be able to log in.",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      error: "Server Error",
    });
  }
};

///////////for login
const loginController = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await userSchema.findOne({ email: email });
    if (!user)
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    const isValidPass = await bcrypt.compare(password, user.password);
    if (!isValidPass) {
      return res.status(400).json({
        success: false,
        message: "Invalid Password",
      });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_KEY, {
      expiresIn: "1h",
    });
    
    user.password = undefined;
    return res.status(200).send({
      message: "Login success successfully",
      success: true,
      token,
      userData: user,
    });
  } catch (error) {
    console.log("Error : ", error);
    return res.status(500).json({
      success: false,
      error: "Internal Server Error",
    });
  }
};

////////send all items to frontend
const sendAllItemsController = async (req, res) => {
  try {
    const allItems = await itemSchema.find();

    if (!allItems)
      return res.status(404).json({
        success: false,
        message: "no items found!!",
      });

    return res.status(200).json({
      success: true,
      data: allItems,
    });
  } catch (error) {
    console.log("Error in sending all Items : ", error);
    return res.status(500).json({
      success: false,
      message: "something went wrong",
    });
  }
};

//////////////fetch item details
const sendItemDetailsController = async (req, res) => {
const { itemId } = req.params;

  try {
    if (!mongoose.Types.ObjectId.isValid(itemId)) {
      return res.status(400).json({ success: false, error: "Invalid itemId format" });
    }

    const itemDetails = await itemSchema.findById(itemId);

    if (!itemDetails) {
      return res.status(404).json({ success: false, error: "No item found" });
    }

    res.json({ success: true, data: itemDetails });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

module.exports = {
  loginController,
  registerController,
  sendAllItemsController,
  sendItemDetailsController,
};
