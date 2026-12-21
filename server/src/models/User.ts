import mongoose, { Schema } from "mongoose";

interface IUser {
  fullName: string;
  email: string;
  password: string;
  phone: string;
  role: "customer" | "admin" ;
}

const userSchema = new Schema<IUser>({
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  role: {
  type: String,
  enum: ["customer", "admin"],
  default: "customer",
},
});

const User = mongoose.model<IUser>("User", userSchema);

export default User;