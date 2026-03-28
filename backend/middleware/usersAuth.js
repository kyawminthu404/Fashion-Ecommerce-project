import jwt from 'jsonwebtoken'

//User Authication Middleware
const auth = async (req, res, next) => {
  try {
    const { token } = req.headers;

    if (!token) {
      res.status(400).json({
        success: false,
        message: "Token Not Found"
      });
    }

    const token_decode = jwt.verify(token, process.env.JWT_SECRET);//return a object
    req.body.userId = token_decode.id;
    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internet server error",
      error: error.message
    })
  }
}

export default auth;