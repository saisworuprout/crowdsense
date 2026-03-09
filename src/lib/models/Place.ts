import mongoose, { Schema, Document } from "mongoose";

export interface IPlace extends Document {
    name: string;
    slug: string;
    category: "Historical" | "Religious" | "Nature" | "Food" | "Museums" | "Shopping";
    description: string;
    image: string;
    crowdLevel: "low" | "moderate" | "high";
    rating: number;
    openingHours: string;
    ticketPrice: string;
    bestVisitTime: string;
    location: {
        lat: number;
        lng: number;
        address: string;
    };
    popularTimes: {
        hour: number;
        level: number;
    }[];
}

const PlaceSchema: Schema = new Schema(
    {
        name: { type: String, required: true },
        slug: { type: String, required: true, unique: true },
        category: {
            type: String,
            enum: ["Historical", "Religious", "Nature", "Food", "Museums", "Shopping"],
            required: true,
        },
        description: { type: String, required: true },
        image: { type: String, required: true },
        crowdLevel: {
            type: String,
            enum: ["low", "moderate", "high"],
            default: "low",
        },
        rating: { type: Number, default: 0 },
        openingHours: { type: String, required: true },
        ticketPrice: { type: String, required: true },
        bestVisitTime: { type: String, required: true },
        location: {
            lat: { type: Number, required: true },
            lng: { type: Number, required: true },
            address: { type: String, required: true },
        },
        popularTimes: [
            {
                hour: { type: Number, required: true },
                level: { type: Number, required: true }, // 0 to 100
            },
        ],
    },
    { timestamps: true }
);

export const Place = mongoose.models.Place || mongoose.model<IPlace>("Place", PlaceSchema);
