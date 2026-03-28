import { Order } from "../models/orders.model.js";
import { User } from "../models/users.model.js";

//place order
const placeOrder = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;

    const order = await Order.create({
      userId,
      items,
      amount,
      address,
      paymentMethod: 'COD',
      payment: false,
      date: Date.now()
    });

    await User.findByIdAndUpdate(userId, { cartData: {} });

    if (order) {
      res.status(201).json({
        success: true,
        message: "Order Placed"
      })
    } else {
      res.status(400).json({
        success: false,
        message: "Placed Order Failed"
      })
    }

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internet server error",
      error: error.message
    })
  }
}

//view orders in admin
const viewOrdersInAdmin = async (req, res) => {
  try {
    const orders = await Order.find();

    if (orders) {
      res.status(200).json({
        success: true,
        orders
      });
    } else {
      res.status(400).json({
        success: false,
        message: 'Orders Not Found'
      });
    }

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internet server error",
      error: error.message
    })
  }
}

//view orders
const viewOrdersInUser = async (req, res) => {
  try {
    const { userId } = req.body;

    const orders = await Order.find({ userId });

    if (orders) {
      res.status(200).json({
        success: true,
        orders
      });
    } else {
      res.status(400).json({
        success: false,
        message: 'Orders Not Found'
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internet server error",
      error: error.message
    })
  }
}


const updateOrderStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;

    await Order.findByIdAndUpdate(orderId, { status });

    res.status(200).json({
      success: true,
      message: "Status Updated"
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internet server error",
      error: error.message
    })
  }
}

const deleteOrderinAdmin = async (req, res) => {
  try {
    const { orderId } = req.body;

    await Order.findByIdAndDelete(orderId);

    res.status(200).json({
      success: true,
      message: "Order Deleted Successfully"
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internet server error",
      error: error.message
    })
  }
}

const deleteOrderinUser = async (req, res) => {
  try {
    const { userId, orderId } = req.body;

    const orders = await Order.find({ userId });

    if (!orders) {
      res.status(400).json({
        success: false,
        message: "User's Orders Not Found"
      })
    }

    const order = await Order.findById(orderId);
    if (!order) {
      res.status(400).json({
        success: false,
        message: "Order Not Found"
      })
    }

    await Order.findByIdAndDelete(orderId);

    res.status(200).json({
      success: true,
      message: "Cannel Order Successfully"
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internet server error",
      error: error.message
    })
  }
}

export {
  placeOrder,
  viewOrdersInAdmin,
  viewOrdersInUser,
  updateOrderStatus,
  deleteOrderinAdmin,
  deleteOrderinUser
}