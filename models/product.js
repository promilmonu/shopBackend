const mongoose = require("mongoose");

function arrayLimit(val) {
  return val.length <= 4;
}

const productSchema = new mongoose.Schema(
  {
    
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    subcategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SubCategory",
      required: true,
    },
    brand: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand",
      required: true,
    },

    priceBySize: [
      {
        label: {
          type: String,
          required: true,
          trim: true,
        },
        value: {
          type: String,
          trim: true,
        },
        price: {
          buy: {
            type: Number,
            required: true,
            min: 0,
          },
          sale: {
            type: Number,
            required: true,
            min: 0,
          },
          currency: {
            type: String,
            required: true,
            default: "USD",
          },
          discount: {
            percentage: {
              type: Number,
              default: 0,
              min: 0,
              max: 100,
            },
            active: {
              type: Boolean,
              default: false,
            },
          },
        },
        stock: {
          total: {
            type: Number,
            required: true,
            default: 0,
            min: 0,
          },
          available: {
            type: Number,
            required: true,
            default: 0,
            min: 0,
          },
        },
      },
    ],

    size: [
      {
        label: { type: String, required: true, trim: true },
        value: { type: String, required: true, trim: true },
        _id: false,
      },
    ],

    specifications: {
      color: {
        type: [String], // aligns with Angular form array
        validate: {
          validator: (val) => val.length > 0,
          message: "At least one color is required",
        },
      },
    },

    images: {
      type: [String],
      validate: [arrayLimit, "{PATH} exceeds the limit of 4"],
      required: true,
    },

    status: {
      inStock: {
        type: Boolean,
        default: false, // matches Angular default
      },
      featured: {
        type: Boolean,
        default: false,
      },
      isNew: {
        type: Boolean,
        default: false,
      },
    },

    metadata: {
      sku: {
        type: String,
        unique: true,
        required: true,
        trim: true,
      },
      dateAdded: {
        type: Date,
        default: Date.now,
      },
      lastUpdated: {
        type: Date,
        default: Date.now,
      },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Product", productSchema);
