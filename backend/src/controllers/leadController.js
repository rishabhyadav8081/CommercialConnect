import {
  createLead,
  deleteLead,
  findLeads,
  updateLeadStatus,
} from "../models/leadModel.js";

export async function submitLead(req, res) {
  const {
    name,
    phone,
    email = "",
    message = "",
    propertyId = null,
    source = "Website",
  } = req.body;
  const cleanPhone = String(phone || "").replace(/\D/g, "");
  if (cleanPhone && !/^\d{10}$/.test(cleanPhone))
    return res.status(400).json({
      message: "Please enter a valid 10-digit phone number.",
    });
  const id = await createLead({
    name: String(name || "Website visitor").trim(),
    phone: cleanPhone,
    email: String(email).trim(),
    message: String(message).trim(),
    propertyId,
    source,
  });
  res.status(201).json({ id, message: "Enquiry received" });
}
export const listLeads = async (_req, res) => res.json(await findLeads());
export async function changeLeadStatus(req, res) {
  await updateLeadStatus(req.params.id, String(req.body.status || "New"));
  res.json({ ok: true });
}
export async function removeLead(req, res) {
  await deleteLead(req.params.id);
  res.status(204).end();
}
