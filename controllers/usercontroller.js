const user = require("../models/user");
const bcrypt = require("bcryptjs");
const { userSchema, loginUserSchema } = require("../validation/zod");
const { ZodError, uuidv4 } = require("zod");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const usermodule = {
  createuser: async (req, res) => {
    try {
      // validate request body
      const data = userSchema.parse(req.body);

      const existingUser = await user.findOne({
        where: { email: data.email },
        attributes: { exclude: ["password"] },
      });

      if (existingUser) {
        return res.status(409).json({
          success: 0,
          msg: `User already exists for ${data.email}`,
        });
      }

      const hashedpassword = await bcrypt.hash(data.password, 10);
      await user.create({
        email: data.email,
        password: hashedpassword,
        role: data.role,
      });

      return res.status(201).json({
        success: 1,
        msg: "User created successfully",
      });
    } catch (error) {
      // ✅ check ZodError explicitly
      if (error instanceof ZodError) {
        return res.status(400).json({
          success: 0,
          errors: error.issues.map((err) => ({
            path: err.path.join("."),
            message: err.message,
          })),
        });
      }

      // ✅ fallback for other errors
      console.error("Unexpected error:", error);
      return res.status(500).json({
        success: 0,
        msg: "Oops! Something went wrong",
      });
    }
  },

  loginUser: async (req, res) => {
    try {
      const { email, password } = loginUserSchema.parse(req.body);

      const existingUser = await user.findOne({ where: { email: email } });
      if (!existingUser) {
        return res.status(404).json({
          success: 0,
          msg: `User not exist for ${email} `,
        });
      }

      const isMatch = await bcrypt.compare(password, existingUser.password);

      if (!isMatch) {
        return res.status(400).json({
          success: 0,
          msg: "Invalid Password ",
        });
      }

      const token = jwt.sign(
        {
          id: existingUser.id,
          email: existingUser.email,
          role: existingUser.role,
        },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );

      return res.status(200).json({
        success: 1,
        msg: "Login Succesful",
        token : token
      });
    } catch (error) {
      // ✅ check ZodError explicitly
      if (error instanceof ZodError) {
        return res.status(400).json({
          success: 0,
          errors: error.issues.map((err) => ({
            path: err.path.join("."),
            message: err.message,
          })),
        });
      }

      // ✅ fallback for other errors
      console.error("Unexpected error:", error);
      return res.status(500).json({
        success: 0,
        msg: "Oops! Something went wrong",
      });
    }
  },
};

module.exports = usermodule;
