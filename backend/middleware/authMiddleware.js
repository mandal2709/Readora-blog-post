import User from "../models/userSchema.js";
import httpStatus from "http-status";

export const authMiddleware = async (req, res, next) => { 
    
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        console.log("Authorization token required");
        return res.status(httpStatus.UNAUTHORIZED).json({ message: "Authorization token required" });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
        console.log("Invalid token format");
        return res.status(httpStatus.UNAUTHORIZED).json({ message: "Invalid token format" });
    }

    try {
        const user = await User.findOne({ token });
        if (!user) {
            console.log("Invalid or expired token");
            return res.status(httpStatus.UNAUTHORIZED).json({ message: "Invalid or expired token" });
        }
        req.user = user;
        next();
    } catch (error) {
        console.log("Error in authentication middleware:", error);
        return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: "Internal server error" });
    }
}