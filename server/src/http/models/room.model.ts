import mongoose from "mongoose"

const Room = new mongoose.Schema({
  room_name: {
    type: String,
    required: true,
    unique: true
  },
  admin_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  }  
}, {timestamps : true})

export default mongoose.model('room' , Room);