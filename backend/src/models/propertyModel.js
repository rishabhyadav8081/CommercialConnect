import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    propertyId: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true, trim: true },
    city: { type: String, trim: true },
    location: { type: String, required: true, trim: true },
    reraNumber: { type: String, default: "", trim: true },
    possession: { type: String, default: "", trim: true },
    category: { type: String, default: "Office Space" },
    propertyType: { type: String, required: true },
    intent: { type: String, default: "Buy", trim: true },
    price: { type: Number, required: true, min: 0 },
    priceUnit: { type: String, default: "Lakhs" },
    area: Number,
    bhk: String,
    furnishing: { type: String, default: "", trim: true },
    floor: { type: String, default: "", trim: true },
    facing: { type: String, default: "", trim: true },
    units: { type: String, default: "", trim: true },
    status: { type: String, default: "Available" },
    listingTag: { type: String, default: "", trim: true },
    images: { type: [String], default: [] },
    description: { type: String, default: "" },
    amenities: { type: [String], default: [] },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
);
propertySchema.index({ active: 1, createdAt: -1 });
propertySchema.index({ active: 1, city: 1, createdAt: -1 });
propertySchema.index({ active: 1, category: 1 });
propertySchema.index({ active: 1, propertyType: 1 });
propertySchema.index({ active: 1, location: 1 });
const Property = mongoose.model("Property", propertySchema);

export function mapProperty(row) {
  if (!row) return null;
  return {
    id: row.propertyId,
    title: row.title,
    city: row.city || "",
    location: row.location,
    reraNumber: row.reraNumber || "",
    possession: row.possession || "",
    category: row.category,
    propertyType: row.propertyType,
    intent: row.intent || "",
    saleprice: row.price,
    salepricein: row.priceUnit,
    Area: row.area,
    bhk: row.bhk,
    furnishing: row.furnishing || "",
    floor: row.floor || "",
    facing: row.facing || "",
    units: row.units || "",
    status: row.status,
    listingTag: row.listingTag || "",
    images: row.images || [],
    about: row.description ? [row.description] : [],
    amenities: row.amenities || [],
    active: Boolean(row.active),
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}
export async function findProperties({
  includeInactive = false,
  filter = {},
  skip = 0,
  limit,
} = {}) {
  const query = { ...(includeInactive ? {} : { active: true }), ...filter };
  let request = Property.find(query).sort({ createdAt: -1 }).skip(skip);
  if (Number.isFinite(limit)) request = request.limit(limit);
  return (await request.lean()).map(mapProperty);
}
export const countFilteredProperties = (filter = {}) =>
  Property.countDocuments({ active: true, ...filter });
export async function findPropertyById(id, { includeInactive = false } = {}) {
  return mapProperty(
    await Property.findOne({
      propertyId: id,
      ...(includeInactive ? {} : { active: true }),
    }).lean(),
  );
}
export async function createProperty(p) {
  return mapProperty(
    await Property.create({
      propertyId: p.id,
      title: p.title,
      city: p.city,
      location: p.location,
      reraNumber: p.reraNumber,
      possession: p.possession,
      category: p.category,
      propertyType: p.propertyType,
      intent: p.intent,
      price: p.price,
      priceUnit: p.priceUnit,
      area: p.area,
      bhk: p.bhk,
      furnishing: p.furnishing,
      floor: p.floor,
      facing: p.facing,
      units: p.units,
      status: p.status,
      listingTag: p.listingTag,
      images: p.images,
      description: p.description,
      amenities: p.amenities,
      active: Boolean(p.active),
    }),
  );
}
export async function updateProperty(id, p) {
  return mapProperty(
    await Property.findOneAndUpdate(
      { propertyId: id },
      {
        title: p.title,
        city: p.city,
        location: p.location,
        reraNumber: p.reraNumber,
        possession: p.possession,
        category: p.category,
        propertyType: p.propertyType,
        intent: p.intent,
        price: p.price,
        priceUnit: p.priceUnit,
        area: p.area,
        bhk: p.bhk,
        furnishing: p.furnishing,
        floor: p.floor,
        facing: p.facing,
        units: p.units,
        status: p.status,
        listingTag: p.listingTag,
        images: p.images,
        description: p.description,
        amenities: p.amenities,
        active: Boolean(p.active),
      },
      { new: true, runValidators: true },
    ).lean(),
  );
}
export const deleteProperty = (id) => Property.deleteOne({ propertyId: id });
export const countProperties = () => Property.countDocuments();
export const countActiveProperties = () =>
  Property.countDocuments({ active: true });
