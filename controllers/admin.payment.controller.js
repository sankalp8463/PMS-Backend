const Payment = require('../models/payment.model');

const createPayment = async (req, res) => {
    try {
        console.log('Admin payment request:', req.body);
        const { vehicleNumber, paymentMethod, transactionId, amountPaid } = req.body;
        
        if (!vehicleNumber || !paymentMethod || !amountPaid) {
            return res.status(400).json({ error: 'Missing required fields' });
        }
        
        const payment = new Payment({
            vehicleNumber, 
            paymentMethod, 
            transactionId, 
            amountPaid, 
            paymentStatus: 'completed',
            paymentDate: new Date()
        });
        
        await payment.save();
        console.log('Payment created successfully:', payment._id);
        
        const responsePayment = {
            ...payment.toObject(),
            paymentStatus: payment.paymentStatus
        };
        
        res.status(201).json(responsePayment);
    } catch (error) {
        console.error('Create payment error:', error);
        res.status(400).json({ error: error.message });
    }
};

const getPayments = async (req, res) => {
    try {
        const payments = await Payment.find().sort({ paymentDate: -1 });
        res.json(payments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    createPayment,
    getPayments
};