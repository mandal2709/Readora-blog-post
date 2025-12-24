import User from "../models/userSchema.js";
import bcrypt from "bcrypt";
import httpStatus from "http-status";
import crypto from "crypto";

export const signup = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    const existingUser = await User.findOne({ username });
      if (existingUser) {
        console.log("User already exists");
      return res
        .status(httpStatus.FOUND)
            .json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
        username: username,
        email: email,
        password: hashedPassword,
    });

    await newUser.save();

    console.log("User Registered");
    res.status(httpStatus.CREATED).json({ message: "User Registered" });
  } catch (e) {
      console.log("Error during registration:", e);
    res.json({ message: `Something went wrong ${e}` });
  }
};

export const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        console.log("Email and password are required");
        return res.status(httpStatus.BAD_REQUEST).json({ message: "Email and password are required" });
    }

    try {
        const user = await User.findOne({ email });
        if (!user) {
            console.log("User not found");
            return res.status(httpStatus.NOT_FOUND).json({ message: "User not found" });
        }

        let isPasswordValid = await bcrypt.compare(password, user.password);
        if (isPasswordValid) {
            let token = crypto.randomBytes(20).toString("hex");
            user.token = token;
            await user.save();
            return res.status(httpStatus.OK).json({ message: "Login successful", token: token });
        } else {
            console.log("Invalid password or username");
            return res.status(httpStatus.UNAUTHORIZED).json({ message: "Invalid password or username" });
        }
    } catch (e) {
        console.log("Error during login:", e);
        res.json({ message: `Something went wrong ${e}` });
    }
}

export const logout = async (req, res) => {
  const authHeader = req.headers.authorization;

  console.log("AUTH HEADER:", authHeader);

  if (!authHeader) {
    return res.status(400).json({ message: "Token is required" });
  }

  const token = authHeader.split(" ")[1];

  const user = await User.findOne({ token });
  if (!user) {
    return res.status(401).json({ message: "Invalid token" });
  }

  user.token = null;
  await user.save();

  return res.status(200).json({ message: "Logged out successfully" });
};


