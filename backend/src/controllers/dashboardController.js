import { countArticles } from "../models/articleModel.js";
import { countLeads, countNewLeads } from "../models/leadModel.js";
import {
  countActiveProperties,
  countProperties,
} from "../models/propertyModel.js";

export async function getSummary(_req, res) {
  const [properties, activeProperties, leads, newLeads, articles] =
    await Promise.all([
      countProperties(),
      countActiveProperties(),
      countLeads(),
      countNewLeads(),
      countArticles(),
    ]);
  res.json({
    properties,
    activeProperties,
    leads,
    newLeads,
    articles,
  });
}
