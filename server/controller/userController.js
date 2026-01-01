const userSchema = require("../models/userSchema.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

module.exports.createUser = async (req, res) => {
  console.log(req.body);
  try {
    const { username, password, firstName, lastName, email } = req.body;
    const userExists = await userSchema.findOne({ username: username });
    console.log("Found User:", userExists); // <--- Add this!
    if (userExists) {
      return res.json({ message: "User already exists", status: false });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await userSchema.create({
      username,
      password: hashedPassword,
      firstName,
      lastName,
      email,
    });

    return res.status(201).json({
      message: `New user created successfully with the name : ${newUser.firstName}`,
    });
  } catch (err) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const existingUser = await userSchema.findOne({ username: username });
    if (!existingUser) {
      return res
        .status(404)
        .json({ message: "No such user found, your erred" });
    }

    const match = await bcrypt.compare(password, existingUser.password);
    if (match) {
      const token = jwt.sign(
        {
          _id: existingUser._id,
          email: existingUser.email,
        },
        process.env.SECRET_KEY,
        { expiresIn: "1h" },
      );
      res.status(200).json({
        success: true,
        data: {
          _id: existingUser._id,
          email: existingUser.email,
          token: token,
        },
      });
    } else {
      return res
        .status(404)
        .json({ message: "Wrong details please check at once" });
    }
  } catch (err) {
    console.log(`Error: ${err}`);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
