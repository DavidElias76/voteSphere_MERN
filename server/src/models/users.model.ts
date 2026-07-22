import { Document, Schema, model } from "mongoose";
import { kMaxLength } from "node:buffer";

interface UserI extends Document {
    name: string
    email: string
    password: string
    wallet_address: string
    role: string
    is_verified: boolean
}

const userSchema = new Schema<UserI>({
    name: {
        type: String,
        required: [true, "username is required"],
        unique: true,
        lowercase: true,      
        minlength: 2,
        maxlength: 50,
        trim: true
    },
    email: {
        type: String,
        required: [true, 'User email is required'],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/\S+@\S+\.\S+/, 'Please fill a valid email address']
    },
    password: {
        type: String,
        required: [true, 'User password is required'],
        minlength: 6,
        select: false,
        trim: true
    },
    wallet_address: {
        type: String,
        required: true,
        unique: true,
        maxlength: 42
    }, 
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: "user",
        required: true,
        lowercase: true,
    },
    is_verified: {
        type: Boolean,
        default: false,
        required: true
    }
}, { timestamps: true})

const User = model<UserI>("User", userSchema)

export default User;