import mongoose from "mongoose"

const User = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true
  },
  user_name: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true,
  },
  isOnline: {
    type: Boolean,
    default: false
  },
  positionX: {
    type: Number,
    required: false,
    default: 0
  },
  positionY: {
    type: Number,
    required: false,
    default: 0
  }  
}, {timestamps : true})

export default mongoose.model('user' , User);