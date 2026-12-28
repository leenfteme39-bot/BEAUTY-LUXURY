
import mongoose, { Schema } from "mongoose";

interface IAppointment {
  customer?: mongoose.Types.ObjectId;
  customerName: string;
  customerPhone: string;
  service: mongoose.Types.ObjectId;
  startAt: Date;
  endAt: Date;
  duration: number;
  status: "booked" | "cancelled";
  createdByAdmin: boolean;
}

const appointmentSchema = new Schema<IAppointment>(
  {
    customer: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    customerName: {
      type: String,
      required: true,
    },
    customerPhone: {
      type: String,
      required: true,
    },
    service: {
      type: Schema.Types.ObjectId,
      ref: "Service",
      required: true,
    },
    startAt: {
      type: Date,
      required: true,
    },
    endAt: {
      type: Date,
      required: true,
    },
    duration: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["booked", "cancelled"],
      default: "booked",
    },
    createdByAdmin: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

appointmentSchema.index(
  { startAt: 1 },
  {
    unique: true,
    partialFilterExpression: { status: "booked" },
  }
);

const Appointment = mongoose.model<IAppointment>(
  "Appointment",
  appointmentSchema
);

export default Appointment;
