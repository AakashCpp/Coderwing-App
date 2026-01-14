import User from "../models/auth.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

function response(ok, message, data) {
  return { ok, message, data };
}

export const userRegister = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    if ([username, email, password].some((field) => field?.trim() === "")) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password.length < 8) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters long" });
    }

    // ✅ HASH PASSWORD
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    const createdUser = await User.findById(newUser._id).select("-password");
    if (!createdUser) {
      throw new ApiError(
        500,
        "Something went wrong while registering the user"
      );
    }

    return res
      .status(201)
      .json({ message: "User registered successfully", createdUser });
  } catch (error) {
    console.error("Error during registration:", error.message, error);
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

export const userLogin = async (req, res) => {
  console.log("Login request received:", req.body);

  const { email, password } = req.body;
  console.log("Email:", email, "Password:", password);
  try {
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await User.findOne({
      email,
    });
    if (!user) {
      return res.status(400).json(response(false, "User does not exists"));
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    // 3. Compare password
    if (password === hashedPassword) {
      return res.status(401).json({
        ok: false,
        message: "Invalid credentials",
      });
    }

    // generate token
    const JWT_SECRET = "catch me if you can";
    const REFFRESH_JWT_SECRET = "catch me if you can refresh";
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, {
      expiresIn: "1d",
    });
    const reffreshToken = jwt.sign({ userId: user._id }, REFFRESH_JWT_SECRET, {
      expiresIn: "7d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV !== "development",
    });
    res.cookie("reffreshToken", reffreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV !== "development",
    });

    res.status(200).json(
      response(true, "Logged in successfully", {
        token,
        reffreshToken,
        user: {
          _id: user._id,
          email: user.email,
          username: user.username,
          //NOT include password
        },
      })
    );

    console.log("Login successful:", user.username, token, reffreshToken);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const userLogout = async (req, res) => {
  try {
    res.clearCookie("token");
    res.clearCookie("refreshToken");
    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Something went wrong", error: error.message });
  }
};
