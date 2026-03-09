import mongoose, { Schema, Document } from "mongoose";

export interface IExperience extends Document {
    title: string;
    slug: string;
    description: string;
    image: string;
    provider: string;
    price: string;
    duration: string;
    rating: number;
    category: "Tour" | "Activity" | "Food Walk";
    includes: string[];
}

const ExperienceSchema: Schema = new Schema(
    {
        title: { type: String, required: true },
        slug: { type: String, required: true, unique: true },
        description: { type: String, required: true },
        image: { type: String, required: true },
        provider: { type: String, required: true },
        price: { type: String, required: true },
        duration: { type: String, required: true },
        rating: { type: Number, default: 0 },
        category: {
            type: String,
            enum: ["Tour", "Activity", "Food Walk"],
            required: true,
        },
        includes: [{ type: String }],
    },
    { timestamps: true }
);

export const Experience = mongoose.models.Experience || mongoose.model<IExperience>("Experience", ExperienceSchema);
