const mongoose = require('mongoose');

function arrayLimit(val) {
  return val.length <= 4;
}

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  subcategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subcategory',
    required: true
  },
   brand: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Brand',
    required: true
  },
  price: {
    base: {
      type: Number,
      required: true
    },
    currency: {
      type: String,
      default: "USD"
    },
    discount: {
      percentage: {
        type: Number,
        default: 0
      },
      active: {
        type: Boolean,
        default: false
      }
    }
  },
  stock: {
    total: {
      type: Number,
      required: true
    },
    available: {
      type: Number,
      required: true
    },
    warehouse: {
      type: String,
      required: true
    }
  },
specifications: {
  color: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Color',
    required: true
  }],
  
},
 images: {
    type: [String],
    validate: [arrayLimit, '{PATH} exceeds the limit of 4'],
    required: true
  },
  status: {
    inStock: {
      type: Boolean,
      default: true
    },
    featured: {
      type: Boolean,
      default: false
    },
    new: {
      type: Boolean,
      default: false
    }
  },
  metadata: {
    sku: {
      type: String,
      unique: true,
      required: true
    },
    dateAdded: {
      type: Date,
      default: Date.now
    },
    lastUpdated: {
      type: Date,
      default: Date.now
    }
  }
});

module.exports = mongoose.model('Product', productSchema);
