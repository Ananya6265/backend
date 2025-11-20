const user = require("../Models/userModel");
const jwt = require("jsonwebtoken");

// REGISTER
exports.registerController = async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    const existingUser = await user.findOne({ email });

    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const newUser = new user({
      name,
      email,
      password,
      role: role || "student",
    });

    await newUser.save();

    return res.status(201).json({
      message: "User registered successfully",
      user: newUser
    });

  } catch (err) {
    return res.status(500).json({ message: "Internal server error", error: err });
  }
};


// LOGIN
exports.loginController = async (req, res) => {
  const { email, password } = req.body;

  try {
    const existingUser = await user.findOne({ email });

    if (!existingUser) {
      return res.status(404).json("Invalid Email/Password");
    }

    if (existingUser.password !== password) {
      return res.status(404).json("Invalid Email/Password");
    }

    const token = jwt.sign(
      { userId: existingUser._id, role: existingUser.role },
      process.env.JWT_PASSWORD
    );

    res.status(200).json({
      user: {
        _id: existingUser._id,
        name: existingUser.name,
        email: existingUser.email,
        role: existingUser.role,
      },
      token,
    });

  } catch (err) {
    res.status(500).json(err);
  }
};

// LOGOUT
exports.logoutController = (req, res) => {
  try {
    return res.status(200).json({ message: "Logged out successfully" });
  } catch (err) {
    res.status(500).json({ message: "Logout failed" });
  }
};
