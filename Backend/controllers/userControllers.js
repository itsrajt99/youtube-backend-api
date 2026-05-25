import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import userModel from "../models/userModel.js";
import cloudinary from "../config/cloudinary.js";

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};



export const signUp = async (req, res) => {
  try {

    // Destructure body
    const { email, password, channelName, phone } = req.body;

    // Check user already exists
    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // Destructure files
    const { logoUrl } = req.files;

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Upload image
    const uploadedImage = await cloudinary.uploader.upload(
      logoUrl.tempFilePath
    );

    // Create user
    const newUser = new userModel({
      _id: new mongoose.Types.ObjectId(),
      email,
      password: hashedPassword,
      channelName,
      phone,
      logoUrl: uploadedImage.secure_url,
      logoId: uploadedImage.public_id,
    });

    // Save user
    const user = await newUser.save();

    // Generate token
    const token = generateToken(user._id);

    // Response
    res.status(201).json({
      message: "Signup successful",
      token,
      user,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};



export const login = async (req, res) => {
  try {

    // Destructure body
    const { email, password } = req.body;

    // Find user
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Compare password
    const isPasswordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordMatch) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    // Generate token
    const token = generateToken(user._id);

    // Response
    res.status(200).json({
      message: "Login successful",
      token,
      user,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateProfile = async(req,res)=>{
  try {
    const {  channelName, phone } = req.body;
    let updatedData = { channelName, phone };

    // Handle profile picture update
    if (req.files && req.files.logo) {
      const uploadedImage = await cloudinary.uploader.upload(req.files.logo.tempFilePath);
      updatedData.logoUrl = uploadedImage.secure_url;
      updatedData.logoId = uploadedImage.public_id;
    }

    const updatedUser = await userModel.findByIdAndUpdate(req.user._id, updatedData, { new: true });

    res.status(200).json({ message: "Profile updated successfully", updatedUser });
  } catch (error) {
    console.error("Update Profile Error:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
}

export const subscribe = async(req,res)=>{
  try {
    const {channelId } = req.body; // userId = current user, channelId = channel to subscribe to

    if ( req.user._id === channelId) {
      return res.status(400).json({ error: "You cannot subscribe to yourself" });
    }

    // Add the channel to user's subscribed channels
    await userModel.findByIdAndUpdate(req.user._id , {
      $addToSet: { subscribedChannels: channelId },
    });

    // Increment subscriber count
    await User.findByIdAndUpdate(channelId, {
      $inc: { subscribers: 1 },
    });

    res.status(200).json({ message: "Subscribed successfully" });
  } catch (error) {
    console.error("Subscription Error:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
}