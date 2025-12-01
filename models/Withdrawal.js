import mongoose from 'mongoose'

const WithdrawalSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  tokens: {
    type: Number,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  upi: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending',
  },
  message: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

export default mongoose.models.Withdrawal || mongoose.model('Withdrawal', WithdrawalSchema)
