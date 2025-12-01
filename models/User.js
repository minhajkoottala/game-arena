import mongoose from 'mongoose'

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Please provide a username'],
    unique: true,
    maxlength: [20, 'Username cannot be more than 20 characters'],
  },
  email: {
    type: String,
    default: '',
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
  },
  tokens: {
    type: Number,
    default: 100,
  },
  avatarUrl: {
    type: String,
    default: '',
  },
  studyingIn: {
    type: String,
    default: '',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

export default mongoose.models.User || mongoose.model('User', UserSchema)
