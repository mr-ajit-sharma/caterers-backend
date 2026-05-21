const mongoose = require("mongoose");

const catererSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },

    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
      maxlength: [150, "Location cannot exceed 150 characters"],
    },

    pricePerPlate: {
      type: Number,
      required: [true, "Price per plate is required"],
      validate: {
        validator: (value) => typeof value === "number" && value > 0,
        message: "Price per plate must be a positive number",
      },
    },

    cuisines: {
      type: [String], // Array of strings
      required: [true, "Cuisines array is required"],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: "Cuisines must be a non-empty array",
      },
    },

    rating: {
      type: Number,
      required: [true, "Rating is required"],
      validate: {
        validator: (value) => typeof value === "number" && value >= 0 && value <= 5,
        message: "Rating must be a number between 0 and 5",
      },
    },
  },
  {
    timestamps: true,

    
    toJSON: {
      virtuals: true,
      transform: (_doc, ret) => {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

catererSchema.index({ location: 1 });
catererSchema.index({ rating: -1 });
catererSchema.index({ pricePerPlate: 1 });

module.exports = mongoose.model("Caterer", catererSchema);