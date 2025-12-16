import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password : {
        type : String,
        required : true
    },
    name : {
        type : String,
        required : true
    },
    lastLogin : {
        type : Date,
        default : Date.now
    },
    verified : {
        type : Boolean,
        default : false
    },
    resetPasswordToken : String,
    reserPasswordExpiresAt : Date,
    verificationToken : String,
    verificatinoTokenExpiresAt : Date,
  },
  { timestamps: true }
);

export const UserModule = mongoose.model("User", userSchema)

// timestamps is used to createdat and updatedat fields will be automatically added into the document
