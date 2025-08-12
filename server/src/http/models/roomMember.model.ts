import mongoose from "mongoose"

const RoomMember = new mongoose.Schema({
  room_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  is_removed:{
    type: Boolean,
    default: false
  },
  joined_At:{
    type: Date,
    default: Date.now()
  }
}, {timestamps : true})

RoomMember.index({ room_id: 1, user_id: 1 });

export default mongoose.model('room_member' , RoomMember);