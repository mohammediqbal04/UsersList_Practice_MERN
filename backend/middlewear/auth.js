import jwt from "jsonwebtoken";

const secretKey = "maticzSecretKey";

export const authMiddleware = (req, res, next) => {
  try {
    // console.log('req.headers------', req.headers);

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(403)
        .json({ message: "unath no token provider", error });
    }

    const token = authHeader.split(" ")[1];

    try {
      const decoded = jwt.verify(token, secretKey);
      // console.log('decoded-----', decoded);

      req.user = decoded; // attach userId to request
      next();
    } catch (err) {
      console.log("err-------", err);
      return res.status(403).json({ message: "Invalid or expired", err });
    }
  } catch (error) {
    console.log("error-2222------", error);
    return res.status(500).json({ message: "Server error", error });
  }
};
