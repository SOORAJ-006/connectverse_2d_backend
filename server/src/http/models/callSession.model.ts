import mongoose from "mongoose"

const CallSession = new mongoose.Schema({
  initiator_id: {
    type: mongoose.Schema.ObjectId,
    required: true,
  },
  reciever_id: {
    type: mongoose.Schema.ObjectId,
    required: true,
  },
  room_id: {
    type: mongoose.Schema.ObjectId,
    required: false,
  },
  status:{
    type: String,
    enum: {values: ["pending", "accepted" , "rejected", "ended"], message: "invalid status value"},
    default: "pending",
  }
}, {timestamps : true})

export default mongoose.model('call_session' , CallSession);