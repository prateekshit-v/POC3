import jwt from "jsonwebtoken";

const authmiddleware = (req, res, next) => {
  //check for Authorization header
  const authHeader = req.headers.authorization;
  if(!authHeader||!authHeader.startsWith("Bearer ")){
    return res.status(401).json({
      message:"Access denieed . No token provided"
    })
  }
  const token = authHeader.split(" ")[1]; //Extracting token from "Bearer <token>"
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; //decoded should contain user info like id
    next();
  } catch (error) {
    console.error("Invalid token:", error.message);
    return res.status(401).json({ message: "Invalid token" });
  }
};

export default authmiddleware;