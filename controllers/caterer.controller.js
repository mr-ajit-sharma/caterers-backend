const Caterer = require("../models/Caterer");

const getAllCaterers = async (req, res, next) => {
  try {
    const { location, cuisine, minRating, maxPrice, sortBy, order } = req.query;
    const filter = {};

    if (location) {
      filter.location = { $regex: location, $options: "i" };
    }

    if (cuisine) {
      filter.cuisines = { $regex: cuisine, $options: "i" };
    }

    if (minRating) {
      filter.rating = { ...filter.rating, $gte: Number(minRating) };
    }

    if (maxPrice) {
      filter.pricePerPlate = { $lte: Number(maxPrice) };
    }

    const allowedSortFields = ["rating", "pricePerPlate", "name", "createdAt"];
    const sortField = allowedSortFields.includes(sortBy) ? sortBy : "createdAt";
    const sortOrder = order === "asc" ? 1 : -1;

    const caterers = await Caterer.find(filter).sort({ [sortField]: sortOrder });

    res.status(200).json({
      success: true,
      count: caterers.length,
      data: caterers,
    });
  } catch (error) {
    next(error); 
  }
};
const getCatererById = async (req, res, next) => {
  try {
    const caterer = await Caterer.findById(req.params.id);

    if (!caterer) {
      return res.status(404).json({
        success: false,
        message: `Caterer with id "${req.params.id}" not found`,
      });
    }

    res.status(200).json({
      success: true,
      data: caterer,
    });
  } catch (error) {
    next(error);
  }
};

const createCaterer = async (req, res, next) => {
  try {
    const { name, location, pricePerPlate, cuisines, rating } = req.body;

    const caterer = await Caterer.create({
      name: name.trim(),
      location: location.trim(),
      pricePerPlate,
      cuisines: cuisines.map((c) => c.trim()),
      rating,
    });

    res
      .status(201)
      .location(`/api/caterers/${caterer._id}`)
      .json({
        success: true,
        message: "Caterer created successfully",
        data: caterer,
      });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllCaterers, getCatererById, createCaterer };