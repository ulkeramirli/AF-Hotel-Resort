import mongoose from "mongoose";

const localizedString = {
  az: { type: String, default: "" },
  en: { type: String, default: "" },
  ru: { type: String, default: "" },
};

const settingsSchema = new mongoose.Schema(
  {
    hotelName: localizedString,
    phone: { type: String, default: "" },
    email: { type: String, default: "" },
    address: localizedString,
    instagram: { type: String, default: "" },
    facebook: { type: String, default: "" },
    tiktok: { type: String, default: "" },
    googleMapsLink: { type: String, default: "" },
    reception: { type: String, default: "" },
    aquapark: { type: String, default: "" },
    dining: { type: String, default: "" },
    bookingEnabled: { type: Boolean, default: true },
    bookingClosedMessage: localizedString,
  },
  {
    timestamps: true,
  },
);

delete mongoose.models.Settings;
const Settings = mongoose.model("Settings", settingsSchema);
export default Settings;
