// const jwt = require('../utils/jwt');

// const authenticate = async (req, res, next) => {
//   try {
//     const authHeader = req.headers.authorization;
//     if (!authHeader || !authHeader.startsWith('Bearer ')) {
//       return res.status(401).json({ message: 'Unauthorized' });
//     }

//     const token = authHeader.split(' ')[1];
//     const decoded = jwt.verifyAccessToken(token);
//     req.user = { userId: decoded.userId };
//     next();
//   } catch (err) {
//     return res.status(401).json({ message: 'Invalid or expired token' });
//   }
// };

// module.exports = { authenticate };

const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {

  try {

    const authHeader = req.headers.authorization;

    if (!authHeader) {

      return res.status(401).json({

        success: false,

        message: "Authorization header missing"

      });

    }

    const token = authHeader.split(" ")[1];

    if (!token) {

      return res.status(401).json({

        success: false,

        message: "Token Missing"

      });

    }

    const decoded = jwt.verify(

      token,

      process.env.ACCESS_TOKEN_SECRET

    );

    req.user = decoded;

    next();

  } catch (err) {

    return res.status(401).json({

      success: false,

      message: "Invalid Token"

    });

  }

};



module.exports = authMiddleware;
