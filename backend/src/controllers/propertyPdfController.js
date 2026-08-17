import PDFDocument from "pdfkit";
import { findPropertyById } from "../models/propertyModel.js";

const PAGE = { width: 595.28, height: 841.89, margin: 48 };
const BLUE = "#2563EB";
const NAVY = "#10233F";
const MUTED = "#64748B";
const BORDER = "#DCE6F3";

async function fetchImage(url) {
  if (!/^https?:\/\//i.test(String(url || ""))) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(url, { signal: controller.signal });
    const type = response.headers.get("content-type") || "";
    const declaredSize = Number(response.headers.get("content-length") || 0);
    if (!response.ok || !type.startsWith("image/") || declaredSize > 10_000_000)
      return null;
    const buffer = Buffer.from(await response.arrayBuffer());
    return buffer.length <= 10_000_000 ? buffer : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function ensureSpace(doc, requiredHeight) {
  if (doc.y + requiredHeight > PAGE.height - 58) doc.addPage();
}

function sectionTitle(doc, title) {
  ensureSpace(doc, 44);
  doc.moveDown(0.8);
  doc.font("Helvetica-Bold").fontSize(13).fillColor(NAVY).text(title);
  doc.moveDown(0.35);
  doc.strokeColor(BORDER).lineWidth(1).moveTo(PAGE.margin, doc.y).lineTo(PAGE.width - PAGE.margin, doc.y).stroke();
  doc.moveDown(0.65);
}

function detailRow(doc, label, value) {
  if (value === undefined || value === null || value === "") return;
  ensureSpace(doc, 28);
  const y = doc.y;
  doc.font("Helvetica-Bold").fontSize(9).fillColor(MUTED).text(label.toUpperCase(), PAGE.margin, y, { width: 155 });
  doc.font("Helvetica").fontSize(10.5).fillColor(NAVY).text(String(value), PAGE.margin + 165, y, { width: 330 });
  doc.y = Math.max(doc.y, y + 20);
}

function addImagePage(doc, image, title, index, total) {
  doc.addPage();
  doc.font("Helvetica-Bold").fontSize(18).fillColor(NAVY).text(title);
  doc.font("Helvetica").fontSize(9).fillColor(MUTED).text(`Listing image ${index} of ${total}`);
  const top = doc.y + 20;
  try {
    doc.image(image, PAGE.margin, top, {
      fit: [PAGE.width - PAGE.margin * 2, PAGE.height - top - 78],
      align: "center",
      valign: "center",
    });
  } catch {
    doc.font("Helvetica").fontSize(11).fillColor(MUTED).text("This image format could not be embedded.", PAGE.margin, top);
  }
}

function addFooters(doc) {
  const range = doc.bufferedPageRange();
  for (let pageIndex = range.start; pageIndex < range.start + range.count; pageIndex += 1) {
    doc.switchToPage(pageIndex);
    const originalBottomMargin = doc.page.margins.bottom;
    doc.page.margins.bottom = 0;
    doc.strokeColor(BORDER).moveTo(PAGE.margin, PAGE.height - 42).lineTo(PAGE.width - PAGE.margin, PAGE.height - 42).stroke();
    doc.font("Helvetica").fontSize(8).fillColor(MUTED).text(
      `Commercial Connect  |  Admin listing export  |  Page ${pageIndex + 1} of ${range.count}`,
      PAGE.margin,
      PAGE.height - 31,
      { width: PAGE.width - PAGE.margin * 2, align: "center", lineBreak: false },
    );
    doc.page.margins.bottom = originalBottomMargin;
  }
}

export async function downloadPropertyPdf(req, res) {
  const property = await findPropertyById(req.params.id, { includeInactive: true });
  if (!property) return res.status(404).json({ message: "Property not found" });

  const images = (await Promise.all((property.images || []).map(fetchImage))).filter(Boolean);
  const filename = `${property.title || "property"}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "property";

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename="${filename}-listing.pdf"`);
  res.setHeader("Cache-Control", "private, no-store");

  const doc = new PDFDocument({
    size: "A4",
    margins: { top: PAGE.margin, right: PAGE.margin, bottom: 58, left: PAGE.margin },
    bufferPages: true,
    info: { Title: `${property.title} - Listing Details`, Author: "Commercial Connect" },
  });
  doc.pipe(res);

  doc.roundedRect(PAGE.margin, PAGE.margin, PAGE.width - PAGE.margin * 2, 76, 12).fill(NAVY);
  doc.font("Helvetica-Bold").fontSize(10).fillColor("#93C5FD").text("COMMERCIAL CONNECT", PAGE.margin + 20, PAGE.margin + 17);
  doc.font("Helvetica-Bold").fontSize(22).fillColor("#FFFFFF").text("Property Listing Details", PAGE.margin + 20, PAGE.margin + 35);
  doc.y = PAGE.margin + 100;

  if (images[0]) {
    try {
      doc.image(images[0], PAGE.margin, doc.y, { fit: [PAGE.width - PAGE.margin * 2, 235], align: "center", valign: "center" });
      doc.y += 245;
    } catch {
      // The details remain downloadable even if an external image is unsupported.
    }
  }

  doc.font("Helvetica-Bold").fontSize(24).fillColor(NAVY).text(property.title);
  doc.moveDown(0.25);
  doc.font("Helvetica").fontSize(11).fillColor(MUTED).text([property.location, property.city].filter(Boolean).join(", "));
  doc.moveDown(0.45);
  doc.font("Helvetica-Bold").fontSize(18).fillColor(BLUE).text(`INR ${property.saleprice} ${property.salepricein || ""}`.trim());

  sectionTitle(doc, "Listing overview");
  detailRow(doc, "Listing ID", property.id);
  detailRow(doc, "Category", property.category);
  detailRow(doc, "Property type", property.propertyType);
  detailRow(doc, "Intent", property.intent);
  detailRow(doc, "Listing tag", property.listingTag);
  detailRow(doc, "Status", property.active ? property.status : `${property.status} (hidden)`);
  detailRow(doc, "Location", property.location);
  detailRow(doc, "City", property.city || "Lucknow");

  sectionTitle(doc, "Property specifications");
  detailRow(doc, "Area", property.Area ? `${property.Area} sq.ft.` : "");
  detailRow(doc, "Configuration", property.bhk);
  detailRow(doc, "Furnishing", property.furnishing);
  detailRow(doc, "Floor", property.floor);
  detailRow(doc, "Facing", property.facing);
  detailRow(doc, "Development / units", property.units);
  detailRow(doc, "Possession", property.possession);
  detailRow(doc, "RERA number", property.reraNumber);

  const description = (property.about || []).filter(Boolean).join("\n\n");
  if (description) {
    sectionTitle(doc, "Description");
    doc.font("Helvetica").fontSize(10.5).fillColor(NAVY).text(description, { lineGap: 3 });
  }
  if (property.amenities?.length) {
    sectionTitle(doc, "Amenities");
    property.amenities.forEach((amenity) => {
      ensureSpace(doc, 22);
      doc.font("Helvetica").fontSize(10.5).fillColor(NAVY).text(`- ${amenity}`, { indent: 8, lineGap: 2 });
    });
  }

  ensureSpace(doc, 120);
  sectionTitle(doc, "Record information");
  detailRow(doc, "Created", property.createdAt ? new Date(property.createdAt).toLocaleString("en-IN") : "");
  detailRow(doc, "Last updated", property.updatedAt ? new Date(property.updatedAt).toLocaleString("en-IN") : "");
  detailRow(doc, "Images attached", property.images?.length || 0);

  images.slice(1).forEach((image, index) => addImagePage(doc, image, property.title, index + 2, images.length));
  addFooters(doc);
  doc.end();
}
