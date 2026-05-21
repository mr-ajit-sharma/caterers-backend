
const validateCaterer = (req, res, next) => {
  const { name, location, pricePerPlate, cuisines, rating } = req.body;
  const errors = [];

  if (!name || typeof name !== "string" || name.trim() === "") {
    errors.push("'name' is required and must be a non-empty string");
  }

  if (!location || typeof location !== "string" || location.trim() === "") {
    errors.push("'location' is required and must be a non-empty string");
  }

  if (pricePerPlate === undefined || pricePerPlate === null) {
    errors.push("'pricePerPlate' is required");
  } else if (typeof pricePerPlate !== "number" || isNaN(pricePerPlate)) {
    errors.push("'pricePerPlate' must be a number");
  } else if (pricePerPlate < 0) {
    errors.push("'pricePerPlate' cannot be negative");
  }

  if (!cuisines) {
    errors.push("'cuisines' is required");
  } else if (!Array.isArray(cuisines)) {
    errors.push("'cuisines' must be an array");
  } else if (cuisines.length === 0) {
    errors.push("'cuisines' must contain at least one entry");
  } else if (cuisines.some((c) => typeof c !== "string" || c.trim() === "")) {
    errors.push("Each item in 'cuisines' must be a non-empty string");
  }

  if (rating === undefined || rating === null) {
    errors.push("'rating' is required");
  } else if (typeof rating !== "number" || isNaN(rating)) {
    errors.push("'rating' must be a number");
  } else if (rating < 1 || rating > 5) {
    errors.push("'rating' must be between 1 and 5 (inclusive)");
  }

  if (errors.length > 0) {
    return res.status(422).json({
      success: false,
      message: "Validation failed",
      errors,
    });
  }

  next();
};

module.exports = { validateCaterer };