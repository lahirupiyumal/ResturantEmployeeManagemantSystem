
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const MelissaSchema = new Schema({
  Outlet: { type: String, required: true },
  City: { type: String, required: true },
  InvoiceNumber: { 
    type: String, 
    required: true,
    index: true  // Added index for better query performance
  },
  Date: { 
    type: Date, 
    required: true,
    index: true  // Added index for date-based queries
  },
  Category: { type: String, required: true },
  Item: { type: String, required: true },
  Rate: { 
    type: Number, 
    required: true,
    min: 0  // Ensure rate is non-negative
  },
  Quantity: { 
    type: Number, 
    required: true,
    min: 1  // Minimum quantity is 1
  },
  Agent_Waiter: { 
    type: String, 
    required: true
  },
  OrderType: { 
    type: String, 
    required: true,
    enum: ['DINEIN', 'TAKEAWAY', 'DELIVERY']  // Only allow these values
  },
  GrossPrice: { 
    type: Number, 
    required: true,
    min: 0
  },
  Discount: { 
    type: Number, 
    required: true,
    min: 0,
    default: 0  // Default discount is 0
  },
  Tax: { 
    type: Number, 
    required: true,
    min: 0,
    default: 0  // Default tax is 0
  },
  NetTotal: { 
    type: Number, 
    required: true,
    min: 0
  }
}, { 
  timestamps: true,
  toJSON: { virtuals: true },  // Include virtuals when document is converted to JSON
  toObject: { virtuals: true } // Include virtuals when document is converted to a plain object
});

// Add a virtual for formatted date (optional)
MelissaSchema.virtual('formattedDate').get(function() {
  return this.Date.toLocaleDateString('en-GB'); // DD/MM/YYYY format
});

// Indexes for better query performance
MelissaSchema.index({ InvoiceNumber: 1, Date: 1 });
MelissaSchema.index({ Category: 1 });
MelissaSchema.index({ Item: 1 });
MelissaSchema.index({ Agent_Waiter: 1 });

const Melissa = mongoose.model("Melissa", MelissaSchema);
module.exports = Melissa;





