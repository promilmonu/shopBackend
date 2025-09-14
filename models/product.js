const mongoose = require("mongoose");

function arrayLimit(val) {
  return val.length <= 4;
}

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      require: true,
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
    price: {
      sale: {
        type: Number,
        required: true,
        min: 0,
      },
      buy: {
        type: Number,
        required: true,
        min: 0,
      },
      currency: {
        type: String,
        require: true,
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
        default: false,
      },
      warehouse: {
        type: String,
        trim: true,
      },
    },
    size:[{
      label:String, 
      value:String,
      _id: false
    }],
    specifications: {
      color: [
        {
          type: String,
          trim: true,
        },
      ],
    },
    images: {
      type: [String],
      validate: [arrayLimit, "{PATH} exceeds the limit of 4"],
      required: true,
    },
    status: {
      inStock: {
        type: Boolean,
        default: true,
      },
      featured: {
        type: Boolean,
        default: false,
      },
      new: {
        type: Boolean,
        default: false,
      },
    },
    metadata: {
      sku: {
        type: String,
        unique: true,
        required: true,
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
