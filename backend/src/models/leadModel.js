import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, default: "Website visitor", trim: true },
    phone: { type: String, default: "", trim: true },
    email: { type: String, default: "", trim: true },
    message: { type: String, default: "" },
    propertyId: { type: String, default: null },
    source: { type: String, default: "Website" },
    status: {
      type: String,
      enum: ["New", "Contacted", "Qualified", "Closed"],
      default: "New",
    },
  },
  { timestamps: true },
);
const Lead = mongoose.model("Lead", leadSchema);
const mapLead = (lead) => ({
  id: String(lead._id),
  name: lead.name,
  phone: lead.phone,
  email: lead.email,
  message: lead.message,
  property_id: lead.propertyId,
  source: lead.source,
  status: lead.status,
  created_at: lead.createdAt,
  updated_at: lead.updatedAt,
});

export async function createLead(data) {
  return String((await Lead.create(data))._id);
}
export async function findLeads() {
  return (await Lead.find().sort({ createdAt: -1 }).lean()).map(mapLead);
}
export const updateLeadStatus = (id, status) =>
  Lead.findByIdAndUpdate(id, { status }, { runValidators: true });
export const deleteLead = (id) => Lead.findByIdAndDelete(id);
export const countLeads = () => Lead.countDocuments();
export const countNewLeads = () => Lead.countDocuments({ status: "New" });
