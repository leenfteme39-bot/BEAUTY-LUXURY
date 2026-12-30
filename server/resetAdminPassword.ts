import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import User from "./src/models/User";
import dotenv from "dotenv";

dotenv.config();

const resetPassword = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI!);

    const hashedPassword = await bcrypt.hash("BeautyAdmin2026!", 10);

    const user = await User.findOneAndUpdate(
      { email: "test@example.com" },
      { password: hashedPassword, role: "admin" },
      { new: true }
    );

    if (!user) {
      console.log("Admin user not found");
      return;
    }

    console.log("Admin password updated successfully!");
  } catch (error) {
    console.error(error);
  } finally {
    await mongoose.disconnect();
  }
};

resetPassword();