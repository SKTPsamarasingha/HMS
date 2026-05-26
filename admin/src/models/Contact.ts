import mongoose, { Schema, models, model } from "mongoose";

export interface IContact {
  _id: mongoose.Types.ObjectId;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: Date;
  updatedAt: Date;
}

const ContactSchema = new Schema<IContact>(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
  },
  { timestamps: true, collection: "contact_messages" }
);

export const Contact =
  models.Contact || model<IContact>("Contact", ContactSchema);
