import User from "../models/User.js";
import { newUser } from "../types/user.types.js";
import { Request, Response } from "express";
import bcrypt from "bcrypt";

export const registerUser = async (req: Request<{}, {}, newUser>, res: Response) => {
  try {
    const { name, email, password, photo, gender, dob } = req.body;

    const isUserAlreadyExists = await User.findOne({ email });

    if (isUserAlreadyExists) {
      return res.status(400).json({
        success: false,
        message: "User with this email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      photo,
      gender,
      dob: new Date(dob),
    });

    return res.status(201).json({
      success: true,
      data: newUser,
      message: "Registered Successfully",
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error?.message,
    });
  }
};
