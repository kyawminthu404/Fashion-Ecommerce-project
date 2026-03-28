import { User } from "../models/users.model.js";

//Create cart
const addToCart = async (req, res) => {
  try {
    //add to cart
    const { userId, productId, size } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User Not Found"
      });
    }

    let cartData = await user.cartData;

    if (cartData[productId]) {
      if (cartData[productId][size]) {
        cartData[productId][size] += 1;
      } else {
        cartData[productId][size] = 1
      }
    } else {
      cartData[productId] = {};
      cartData[productId][size] = 1;
    }

    await User.findByIdAndUpdate(userId, { cartData });

    res.status(200).json({
      success: true,
      message: "Added Product Successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internet server error',
      error
    })
  }
}

//View cart
const viewCart = async (req, res) => {
  try {
    const { userId } = req.body;

    const user = await User.findById(userId);
    let cartData = await user.cartData;// return a object

    let cartItems = [];

    if (cartData) {
      for (const items in cartData) {
        for (const item in cartData[items]) {
          if (cartData[items][item] > 0) {
            cartItems.push({
              _id: items,
              size: item,
              quantity: cartData[items][item]
            })
          }
        }
      }
    }

    res.status(200).json({
      success: true,
      cartItems
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internet server error!",
      error: error.message
    })
  }
}

//Update cart
const updateCart = async (req, res) => {
  try {
    //update cart
    const { userId, productId, size, quantity } = req.body;

    const user = await User.findById(userId);
    let cartData = await user.cartData;// return a object

    cartData[productId][size] = quantity;

    await User.findByIdAndUpdate(userId, { cartData });

    res.status(200).json({
      success: true,
      message: "Updated Successfully",
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internet server error!",
      error: error.message
    })
  }
}

//Delete cart
const removeCart = async (req, res) => {
  try {
    //delete cart
    const { userId, productId, size, quantity } = req.body;

    const user = await User.findById(userId);
    let cartData = await user.cartData;// return a object

    cartData[productId][size] = quantity;

    await User.findByIdAndUpdate(userId, { cartData });

    res.status(200).json({
      success: true,
      message: "Successfully Deleted!",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internet server error!",
      error: error.message
    })
  }
}

export {
  addToCart,
  viewCart,
  updateCart,
  removeCart
}