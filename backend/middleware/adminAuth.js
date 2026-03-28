import jwt from "jsonwebtoken";

const adminAuth = async (req, res, next) => {
  try {
    const { token } = req.headers;

    if (!token) {
      res.status(400).json({
        success: false,
        message: "Token Not Found"
      });
    }

    const token_decode = jwt.verify(token, process.env.JWT_SECRET);//return email + password
    if (token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
      return res.status(404).json({
        message: "No Authicate from admin!"
      });
    }
    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internet server error",
      error: error.message
    })
  }
}

export default adminAuth;