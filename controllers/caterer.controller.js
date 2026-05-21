const Caterer = require("../models/Caterer");

const getAllCaterers = async (_req, res, next) => {
  try {
    const caterers = await Caterer.find({});
    res.status(200).json(caterers);
  } catch (error) {
    next(error);
  }
};
const getCatererById = async (req, res, next) => {
  try {
    const caterer = await Caterer.findById(req.params.id);

    if (!caterer) {
      return res.status(404).json({ message: `Caterer with id "${req.params.id}" not found` });
    }

    res.status(200).json(caterer);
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

    res.status(201).location(`/api/caterers/${caterer._id}`).json(caterer);
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllCaterers, getCatererById, createCaterer };