const express = require("express");
const router = express.Router();

const {
  getAllCaterers,
  getCatererById,
  createCaterer,
} = require("../controllers/caterer.controller");

const { validateCaterer } = require("../middlewares/validate");


router.get("/", getAllCaterers);

router.get("/:id", getCatererById);


router.post("/", validateCaterer, createCaterer);

module.exports = router;