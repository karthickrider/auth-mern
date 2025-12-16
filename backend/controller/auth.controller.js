import { UserModule } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { generateTokenAndSetCookie } from "../utils/generateTokenAndSetCookie.js";
import transporter from "../config/nodemailer.js";

export const Signup = async (req, res) => {
  const { email, password, name } = req.body;
  try {
    if (!email || !password || !name) {
      throw new Error("All fields are required");
    }
    const userAlreadyExist = await UserModule.findOne({ email });
    if (userAlreadyExist) {
      return res.status(400).json({ status: false, message: "User already exist!" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const verificationToken = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    const user = new UserModule({
      email,
      name,
      password: hashedPassword,
      verificationToken,
      verificatinoTokenExpiresAt: Date.now() + 24 * 60 * 60 * 1000, //24 hours
    });

    await user.save();

    // jwt token generation

    generateTokenAndSetCookie(res, user._id);

    // sending verificaiton email using nodemialer

    const mailOptions = {
      from : process.env.SENDER_EMAIL,
      to : email,
      subject : "Welcome to MERN",
      text : `Welcome to the MERN stack auth application. Your application has been created with the mail id : ${email}`
    }

    await transporter.sendMail(mailOptions)

    res.status(201).json({
      success: true,
      message: "User created successfully",
      // data: {
      //   ...user._doc,
      //   password: undefined,
      // },
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const Login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res
      .status(400)
      .json({ success: false, message: "Email and Password required..!" });
  }
  try {
    const user = await UserModule.findOne({ email });
    if (!user) {
      res.status(400).json({ success: false, message: "Invalid Email" });
    }
    const isMatched = await bcrypt.compare(password, user.password);
    if (!isMatched) {
      res.status(400).json({ success: false, message: "Invalid Password" });
    }
    generateTokenAndSetCookie(res, user._id);

     res.status(200).json({ success: true, message: "Login Successful..!" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const Logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });
    return res.status(200).json({ success: true, message: "User Logged Out" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
