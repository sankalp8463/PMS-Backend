const mongoose = require('mongoose');

module.exports = (connection) => {
  const adminPaymentSchema = new mongoose.Schema({
    vehicleNumber: { type: String, required: true },
    amount: { type: Number, required: true },
    paymentMethod: { type: String, enum: ['cash', 'razorpay', 'card', 'upi'], required: true },
    status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'completed' },
    transactionId: { type: String },
    paymentDate: { type: Date, default: Date.now },
    createdAt: { type: Date, default: Date.now }
  });

  try {
    return connection.model('Payment');
  } catch (error) {
    return connection.model('Payment', adminPaymentSchema);
  }
};