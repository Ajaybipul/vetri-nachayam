const itemSchema = require("../schemas/itemModel");

const postingItemController = async (req, res) => {
  const { userId } = req.body;
  try {
    let item = { ...req.body, sellerId: userId };

    if (req.file) {
      item.photo = {
        name: req.file.filename,
        path: `/uploads/${req.file.filename}`,
      };
    }

    const savedItem = new itemSchema(item);
    await savedItem.save();

    if (savedItem) {
      return res
        .status(201)
        .json({ success: true, message: "Item posted successfully" });
    }
  } catch (error) {
    console.log(`Error in posting an Item : ${error}`);
    return res.status(500).json({
      success: false,
      message: "Failed to post the item. Please check your data and try again",
    });
  }
};

const sendAllUserItemsController = async (req, res) => {
  const { userId } = req.body;
  try {
    const allItems = await itemSchema.find({
      sellerId: userId,
    });

    if (!allItems)
      return res.status(404).json({
        success: false,
        message: "not found",
      });

    return res.status(200).json({
      success: true,
      data: allItems,
    });
  } catch (error) {
    console.log("Error in getting User Items : ", error);
    return res.status(500).json({
      success: false,
      message: "Server Error! Can't get items.",
    });
  }
};

module.exports = {
  postingItemController,
  sendAllUserItemsController,
};
