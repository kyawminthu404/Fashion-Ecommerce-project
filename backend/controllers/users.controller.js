import { User } from "../models/users.model.js";
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import validator from 'validator'

//create token
const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET);
}

//register user
const userRegister = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'All fields are important'
      });
    }

    const isAlreadyExist = await User.findOne({ email });
    if (isAlreadyExist) {
      return res.status(400).json({
        success: false,
        message: 'Your email is already exist'
      });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Your email is not format'
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Please fill a strong password'
      });
    }

    const user = await User.create({
      username,
      email,
      password
    });

    const token = createToken(user._id);

    res.status(201).json({
      message: "User registered successfully",
      success: true,
      token
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internet server error',
      error
    })
  }
}

//login user
const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found"
      });
    }

    const comparePassword = await bcrypt.compare(password, user.password);
    if (!comparePassword) {
      return res.status(400).json({
        success: false,
        message: "Your password is incorrect"
      });
    }

    const token = createToken(user._id);

    res.status(200).json({
      message: "Login successfully",
      success: true,
      token
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internet server error',
      error
    })
  }
}

//admin login
const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD) {
      return res.status(400).json({
        success: false,
        message: 'Please fill correctly admin email & password'
      });
    }

    const token = jwt.sign(email + password, process.env.JWT_SECRET);

    res.status(200).json({
      success: true,
      message: "Login Successfully",
      token
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internet server error',
      error
    })
  }
}

const updateUserPassword = async (req, res) => {
  try {
    const { email, newPassword, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User is not exist"
      });
    }

    if (newPassword !== password) {
      return res.status(400).json({
        success: false,
        message: "Your comfirm password is incorrect"
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    await User.findByIdAndUpdate(user._id, { password: hashPassword });

    res.status(200).json({
      success: true,
      message: "Set a New Password Successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internet server error',
      error
    })
  }
}

export {
  userRegister,
  userLogin,
  adminLogin,
  updateUserPassword
}