import Shop from "../models/Shop.js";

export const getShops = async (req, res) => {
  const { category, q, lat, lng, radius = 5000 } = req.query;
  let filter = {};

  if (category) filter.category = category;
  if (q) filter.name = { $regex: q, $options: "i" };

  if (lat && lng) {
    filter.coordinates = {
      $near: {
        $geometry: { type: "Point", coordinates: [parseFloat(lng), parseFloat(lat)] },
        $maxDistance: parseInt(radius)
      }
    };
  }

  const shops = await Shop.find(filter);
  res.json(shops);
};