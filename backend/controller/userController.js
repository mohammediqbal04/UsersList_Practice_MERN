import express from "express";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

const secretKey = "maticzSecretKey";

const router = express.Router();

// Register a new user

export const register = async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const user = new User({ username, email, password });
    await user.save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error registering user", error });
  }
};

//User login

export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "Email is required" });
    } else if (user.password !== password) {
      return res.status(400).json({ message: "Invalid password" });
    }

    var token = jwt.sign({ id: user._id, email: user.email }, secretKey, {
      expiresIn: "1h",
    });

    if (token) {
      return res.status(200).json({ message: "login successful", user, token });
    }
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Error logging in", error });
  }
};

// share token in backend

export const details = async (req, res) => {
  try {
    console.log("req.user------", req.user);
    const usersList = await User.find().sort({ createdAt: -1 });
    console.log("user list -----", usersList);
    if (usersList) {
      var data = usersList;
      return res.status(200).json({ message: "", data });
    } else {
      var data = [];
      return res.status(400).json({ message: "", data });
    }
  } catch (error) {}
  console.log("-------------");
};


// update user details

export const updateUser = async (req, res) => {
  console.log(updateUser);
  const userId = req.params.id;
  const { username, email } = req.body;
  try {
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { username, email },
    );
    if (updatedUser) {
      return res
        .status(200)
        .json({ message: "User updated successfully", updatedUser });
    } else {
      return res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    return res.status(500).json({ message: "Error updating user", error });
  }
}

// update block status

export const updateBlockStatus = async (req, res) => {
  const { id } = req.params;
  const { isBlocked } = req.body;

  try {
    const user = await User.findByIdAndUpdate( id, { isBlocked }, { new: true } );
    if (user) {
      return res.status(200).json({ message: "User block status updated", user });
    } else {
      return res.status(404).json({ message: "User not found" });
    }
  }
  catch (error) {
    return res.status(500).json({ message: "Error updating block status", error });
  }
};