import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
    clerkId: string;
    email: string;
    name: string;
    savedPlaces: mongoose.Types.ObjectId[];
    preferences: {
        interests: string[];
        budget: "budget" | "medium" | "luxury";
    };
}

const UserSchema: Schema = new Schema(
    {
        clerkId: { type: String, required: true, unique: true },
        email: { type: String, required: true, unique: true },
        name: { type: String, required: true },
        savedPlaces: [{ type: Schema.Types.ObjectId, ref: "Place" }],
        preferences: {
            interests: [{ type: String }],
            budget: {
                type: String,
                enum: ["budget", "medium", "luxury"],
                default: "medium",
            },
        },
    },
    { timestamps: true }
);

export const User = mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
